"use client";

import { useState, type FormEvent, type ReactNode } from "react";

import { Input } from "@/components/inputs/Input";
import { Stepper } from "@/components/inputs/Stepper";
import { Textarea } from "@/components/inputs/Textarea";

// Check Input, Textarea and Stepper in every variant and state.
// Resize the window to see mobile (<768px), tablet and desktop styles.

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ display: "grid", gap: "24px" }}>
      <h2 style={{ margin: 0, fontSize: "16px" }}>{title}</h2>
      {children}
    </section>
  );
}

export default function InputsSandboxPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [instructions, setInstructions] = useState("");
  const [time, setTime] = useState(10);
  // Uncontrolled form: draft text arrives via defaultValue after mount.
  const [draft, setDraft] = useState("");
  const [formData, setFormData] = useState("");

  const handleUncontrolledSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setFormData(JSON.stringify(Object.fromEntries(data)));
  };

  return (
    <main
      className="container"
      style={{ display: "grid", gap: "48px", paddingBlock: "40px" }}
    >
      <h1 style={{ margin: 0 }}>Form controls</h1>

      <Section title="Input · outlined (Sign in / Sign up)">
        <div style={{ display: "grid", gap: "14px", maxWidth: "360px" }}>
          <Input
            type="email"
            name="email"
            placeholder="Email*"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Input name="name" placeholder="Name*" defaultValue="Victoria" />
          <Input name="nickname" placeholder="With counter" maxLength={32} />
          <Input
            type="email"
            placeholder="Limit, no counter (showCounter={false})"
            maxLength={64}
            showCounter={false}
          />
          <Input
            type="email"
            placeholder="Email*"
            defaultValue="victoria@"
            error="Enter a valid email"
          />
          <Input placeholder="Disabled" disabled />
          <Input type="password" placeholder="Password" disabled />
        </div>
      </Section>

      <Section title="Input · underline (Add recipe)">
        <div style={{ display: "grid", gap: "24px", maxWidth: "650px" }}>
          <Input
            variant="underline"
            name="quantity"
            placeholder="Enter quantity"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
          <Input
            variant="underline"
            label="Ingredients"
            placeholder="With label"
          />
          <Input
            variant="underline"
            name="title"
            placeholder="Enter a description of the dish"
            maxLength={200}
          />
          <Input
            variant="underline"
            placeholder="Enter a description of the dish"
            defaultValue="Enter a description of the dish"
            maxLength={200}
            error
          />
          <Input
            variant="underline"
            placeholder="Enter quantity"
            defaultValue="abc"
            error="Quantity is required"
          />
          <Input variant="underline" placeholder="Disabled" disabled />
        </div>
      </Section>

      <Section title="Input · title (Add recipe: recipe name)">
        <div style={{ display: "grid", gap: "24px", maxWidth: "650px" }}>
          <Input
            variant="title"
            name="title"
            placeholder="The name of the recipe"
          />
          <Input
            variant="title"
            placeholder="The name of the recipe"
            defaultValue="Salmon avocado salad"
          />
          <Input
            variant="title"
            placeholder="The name of the recipe"
            error="Enter the name of the recipe"
          />
          <Input variant="title" placeholder="Disabled" disabled />
        </div>
      </Section>

      <Section title="Textarea (Add recipe)">
        <div style={{ display: "grid", gap: "24px", maxWidth: "650px" }}>
          <Textarea
            name="description"
            placeholder="Enter a description of the dish"
            maxLength={200}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
          <Textarea
            label="Recipe preparation"
            name="instructions"
            placeholder="Enter recipe"
            maxLength={1000}
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
          />
          <Textarea
            placeholder="4 rows, fixed height, no limit"
            rows={4}
            autoResize={false}
          />
          <Textarea
            placeholder="Enter a description of the dish"
            maxLength={200}
            defaultValue="Enter a description of the dish"
            error
          />
          <Textarea placeholder="Disabled" maxLength={200} disabled />
        </div>
      </Section>

      <Section title="Stepper (Cooking time)">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
          <Stepper
            label="Cooking time"
            name="time"
            value={time}
            onChange={setTime}
            min={1}
            max={240}
          />
          <Stepper value={10} onChange={() => {}} min={10} max={20} step={5} />
          <Stepper
            value={10}
            onChange={() => {}}
            error="Set the cooking time"
          />
          <Stepper value={10} onChange={() => {}} disabled />
        </div>
        <p style={{ margin: 0 }}>Controlled value: {time}</p>
      </Section>
      <Section title="Uncontrolled form (native reset, defaultValue, FormData)">
        <form
          onSubmit={handleUncontrolledSubmit}
          style={{ display: "grid", gap: "24px", maxWidth: "650px" }}
        >
          <Input
            variant="underline"
            name="title"
            placeholder="Uncontrolled input"
            maxLength={120}
            defaultValue={draft}
          />
          <Textarea
            name="description"
            placeholder="Uncontrolled textarea"
            maxLength={200}
            defaultValue={draft}
          />
          <Stepper
            name="time"
            value={time}
            onChange={setTime}
            disabled
            label="Disabled (not in FormData)"
          />
          <div style={{ display: "flex", gap: "12px" }}>
            <button
              type="button"
              onClick={() =>
                setDraft(
                  "Saved draft: a moist, pan seared salmon layered on top of spinach, avocado, tomatoes and red onions.",
                )
              }
            >
              Load draft
            </button>
            <button type="reset">Reset</button>
            <button type="submit">Submit</button>
          </div>
          <output>FormData: {formData}</output>
        </form>
      </Section>
    </main>
  );
}
