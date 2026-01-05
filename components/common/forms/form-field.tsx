import { SignUpFormInput } from "@/schema/signUp";
import { JSX } from "react";
import { FieldError, UseFormRegister } from "react-hook-form";

interface FormFieldProps {
  label: string;
  name: keyof SignUpFormInput;
  type: "text" | "email" | "password" | "date" | "textarea" | "radio";
  placeholder?: string;
  options?: string[];
  required?: boolean;
  register: UseFormRegister<SignUpFormInput>;
  error?: FieldError;
}

const inputClasses =
  "block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6";

const radioClasses =
  "relative size-4 appearance-none rounded-full border border-gray-300 bg-white before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-600 checked:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden";

const formatRequiredLabel = (label: string) => (
  <>
    {label} <span className="text-red-500">*</span>
  </>
);

export const FormField = ({
  label,
  name,
  type,
  placeholder,
  options,
  required,
  register,
  error,
}: FormFieldProps) => {
  let field: JSX.Element;

  switch (type) {
    case "textarea":
      field = (
        <textarea
          {...register(name)}
          placeholder={placeholder}
          className={inputClasses + " h-24 resize-y"}
        />
      );
      break;

    case "radio":
      field = (
        <div role="radiogroup" className="mt-2 flex gap-x-6">
          {options?.map((opt, i) => (
            <label key={i} className="flex items-center gap-x-2">
              <input
                type="radio"
                value={opt}
                {...register(name)}
                className={radioClasses}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      );
      break;

    default:
      field = (
        <input
          type={type}
          {...register(name)}
          placeholder={placeholder}
          className={inputClasses}
        />
      );
      break;
  }

  return (
    <div className="sm:col-span-3">
      <label className="block text-sm/6 font-medium text-gray-900">
        {required ? formatRequiredLabel(label) : label}
      </label>
      {field}
      {error && (
        <p className="text-sm text-red-500 mt-2 ml-1">
          {error?.message}
        </p>
      )}
    </div>
  );
};
