"use client";

import { useState } from "react";
import { notFound } from "next/navigation";

import PhotoUpload from "@/components/common/PhotoUpload";

export default function PhotoUploadSandboxPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const [file, setFile] = useState<File | null>(null);
  const [disabled, setDisabled] = useState(false);
  const [showExternalError, setShowExternalError] = useState(false);

  return (
    <main className="container" style={{ display: "grid", gap: "24px" }}>
      <h1>PhotoUpload</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        <label>
          <input
            type="checkbox"
            checked={disabled}
            onChange={(event) => setDisabled(event.target.checked)}
          />{" "}
          disabled
        </label>
        <label>
          <input
            type="checkbox"
            checked={showExternalError}
            onChange={(event) => setShowExternalError(event.target.checked)}
          />{" "}
          external error
        </label>
        <button type="button" onClick={() => setFile(null)}>
          Reset value
        </button>
      </div>

      <p>
        value: {file ? `${file.name} (${file.type}, ${file.size} B)` : "null"}
      </p>

      <PhotoUpload
        value={file}
        onChange={setFile}
        disabled={disabled}
        error={showExternalError ? "Photo is required" : undefined}
      />
    </main>
  );
}
