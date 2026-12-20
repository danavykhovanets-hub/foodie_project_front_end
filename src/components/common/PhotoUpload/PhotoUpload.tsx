"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";
import Image from "next/image";

import ContentImage from "@/components/common/ContentImage";

import { ERROR_MESSAGES } from "@/constants/errorMessages";
import {
  ALLOWED_IMAGE_TYPES,
  validateImageFile,
} from "@/utils/validateImageFile";

import css from "./PhotoUpload.module.css";

type CurrentPhoto = { src: string | null; publicId: string | null };

type PhotoUploadProps = {
  value: File | null;
  // Already saved photo, shown while no new file is selected.
  currentPhoto?: CurrentPhoto | null;
  onChange: (file: File | null) => void;
  // External error from the form, e.g. "photo is required".
  error?: string;
  disabled?: boolean;
  id?: string;
};

// Selected text or links are dragged too; only real files switch the drop state.
const hasFiles = (dataTransfer: DataTransfer | null) =>
  Array.from(dataTransfer?.types ?? []).includes("Files");

export default function PhotoUpload({
  value,
  currentPhoto = null,
  onChange,
  error,
  disabled = false,
  id,
}: PhotoUploadProps) {
  const autoId = useId();
  const inputId = id ?? `photo-upload-${autoId}`;
  const errorId = `${inputId}-error`;

  const inputRef = useRef<HTMLInputElement>(null);
  // dragenter/dragleave also fire on child elements, so a plain boolean flickers.
  const dragDepth = useRef(0);

  const [isDragOver, setIsDragOver] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [failedPhoto, setFailedPhoto] = useState<string>();

  const [prevValue, setPrevValue] = useState(value);
  const [prevDisabled, setPrevDisabled] = useState(disabled);
  if (value !== prevValue || disabled !== prevDisabled) {
    setPrevValue(value);
    setPrevDisabled(disabled);
    setLocalError(null);
  }

  useEffect(() => {
    if (!value) return;

    // The object URL is an external resource: it must be created and revoked in the same
    // effect, otherwise StrictMode's cleanup revokes a URL that useMemo would not recreate.
    const url = URL.createObjectURL(value);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [value]);

  // A file dropped outside the zone would otherwise be opened in the tab and the form data lost.
  useEffect(() => {
    const blockFileDrop = (event: globalThis.DragEvent) => {
      if (!hasFiles(event.dataTransfer) || event.defaultPrevented) return;

      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "none";
    };

    window.addEventListener("dragover", blockFileDrop);
    window.addEventListener("drop", blockFileDrop);

    return () => {
      window.removeEventListener("dragover", blockFileDrop);
      window.removeEventListener("drop", blockFileDrop);
    };
  }, []);

  const src = value ? previewUrl : null;
  const currentPhotoKey = JSON.stringify([
    currentPhoto?.src,
    currentPhoto?.publicId,
  ]);
  const showCurrentPhoto = !value && currentPhoto !== null;
  // A saved photo that failed to load is replaced by the recipe placeholder.
  const isCurrentPhotoBroken = failedPhoto === currentPhotoKey;
  // A broken saved photo keeps the actions, otherwise it could not be removed.
  const hasPhoto = Boolean(value) || currentPhoto !== null;
  const message = localError ?? error;

  const selectFile = (file: File) => {
    const validationError = validateImageFile(file);

    if (validationError) {
      setLocalError(validationError);
      return;
    }

    setLocalError(null);
    onChange(file);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Lets the user pick the same file again after an error or a removal.
    event.target.value = "";

    if (file) selectFile(file);
  };

  const handleDragEnter = (event: DragEvent<HTMLLabelElement>) => {
    if (!hasFiles(event.dataTransfer)) return;

    event.preventDefault();
    if (disabled) return;

    dragDepth.current += 1;
    setIsDragOver(true);
  };

  const handleDragOver = (event: DragEvent<HTMLLabelElement>) => {
    if (!hasFiles(event.dataTransfer)) return;

    // Always prevented, even when disabled, so the browser does not open the file.
    event.preventDefault();
    event.dataTransfer.dropEffect = disabled ? "none" : "copy";
  };

  const handleDragLeave = (event: DragEvent<HTMLLabelElement>) => {
    if (!hasFiles(event.dataTransfer)) return;

    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) setIsDragOver(false);
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    if (!hasFiles(event.dataTransfer)) return;

    event.preventDefault();
    dragDepth.current = 0;
    setIsDragOver(false);

    if (disabled) return;

    const { files } = event.dataTransfer;

    if (files.length > 1) {
      setLocalError(ERROR_MESSAGES.IMAGE_TOO_MANY);
      return;
    }

    if (files[0]) selectFile(files[0]);
  };

  const handleRemove = () => {
    setLocalError(null);
    onChange(null);
    // The button disappears with the photo; keep focus inside the component.
    inputRef.current?.focus();
  };

  const dropzoneClassName = [
    css.dropzone,
    (src || showCurrentPhoto) && css.hasPhoto,
    isDragOver && css.dragOver,
    message && css.error,
    disabled && css.disabled,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={css.wrapper}>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(",")}
        // Hidden by the global class; css.fileInput is the hook for the focus styles.
        className={`visually-hidden ${css.fileInput}`}
        disabled={disabled}
        // Both labels point at this input; an explicit name avoids reading their text twice.
        aria-label={hasPhoto ? "Upload another photo" : "Upload a photo"}
        aria-invalid={message ? true : undefined}
        aria-describedby={message ? errorId : undefined}
        onChange={handleInputChange}
      />

      <label
        htmlFor={inputId}
        className={dropzoneClassName}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onErrorCapture={
          showCurrentPhoto && !isCurrentPhotoBroken
            ? () => setFailedPhoto(currentPhotoKey)
            : undefined
        }
      >
        {src ? (
          <Image src={src} alt="" fill sizes="100vw" className={css.preview} />
        ) : showCurrentPhoto ? (
          <ContentImage
            src={isCurrentPhotoBroken ? null : currentPhoto.src}
            publicId={isCurrentPhotoBroken ? null : currentPhoto.publicId}
            placeholder="recipe"
            alt=""
            sizes="100vw"
            fill
          />
        ) : (
          <>
            <svg className={css.icon} aria-hidden="true">
              <use href="/assets/sprite.svg#icon-upload" />
            </svg>
            <span className="type-link">Upload a photo</span>
          </>
        )}
      </label>

      {hasPhoto && (
        <div className={css.actions}>
          <label
            htmlFor={inputId}
            className={`type-link ${css.action}`}
            aria-hidden="true"
          >
            Upload another photo
          </label>
          <button
            type="button"
            className={`type-link ${css.action}`}
            disabled={disabled}
            onClick={handleRemove}
          >
            Remove photo
          </button>
        </div>
      )}

      {message && (
        <p id={errorId} className={css.message} role="alert">
          {message}
        </p>
      )}
    </div>
  );
}
