import { useForm } from "react-hook-form";

/**
 * Formular zum Anlegen neuer Aufgaben.
 * Validierung erfolgt mit React Hook Form (Pflichtfeld, Mindest-/Maxlaenge).
 */
export default function TaskForm({ addTask }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { title: "" } });

  const onSubmit = async ({ title }) => {
    await addTask(title);
    reset();
  };

  return (
    <form className="task-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="task-form__row">
        <input
          className={`task-form__input ${errors.title ? "is-invalid" : ""}`}
          placeholder="Neue Aufgabe..."
          {...register("title", {
            required: "Bitte gib einen Titel ein.",
            validate: (v) =>
              v.trim().length > 0 || "Der Titel darf nicht nur aus Leerzeichen bestehen.",
            minLength: { value: 3, message: "Mindestens 3 Zeichen." },
            maxLength: { value: 80, message: "Maximal 80 Zeichen." },
          })}
        />
        <button
          className="btn btn--primary"
          type="submit"
          disabled={isSubmitting}
        >
          Hinzufügen
        </button>
      </div>
      {errors.title && (
        <p className="task-form__error">{errors.title.message}</p>
      )}
    </form>
  );
}
