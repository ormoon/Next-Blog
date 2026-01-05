"use client";

import { FormField } from "@/components/common/forms/form-field";
import LoaderIcon from "@/components/common/loaderIcon";
import { SignUpFormInput, signUpFormSchema } from "@/schema/signUp";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

const SignUp = () => {
  const { register, handleSubmit, formState, reset, subscribe } = useForm({
    resolver: zodResolver(signUpFormSchema),
    mode: "onChange",
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      gender: undefined,
      date_of_birth: "",
      password: "",
      confirm_password: "",
    },
  });

  const {
    errors,
    isDirty,
    touchedFields,
    dirtyFields,
    isValid,
    isSubmitting,
    isSubmitted,
    isSubmitSuccessful,
    submitCount,
  } = formState;

  useEffect(
    () =>
      subscribe({
        formState: { values: true },
        callback: ({ values }) => console.log(values),
      }),
    [subscribe]
  );

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  console.log({ errors, isDirty, touchedFields, dirtyFields, isValid });
  console.log({ isSubmitting, isSubmitted, isSubmitSuccessful, submitCount });

  const onSubmit: SubmitHandler<SignUpFormInput> = async (data) => {
    console.log("Form submitted:", data);
  };

  return (
    <div className="my-10 mx-auto  max-w-4xl px-4 py-10 sm:px-6 lg:px-8 bg-white shadow-2xl">
      <div>
        <div className="text-center  text-gray-900 border-b  border-gray-900/10 pb-3">
          <h2 className="text-base/7 font-semibold">
            Sign up for &nbsp;
            <span className="text-xl font-bold">
              i<span className="text-blue-500">Ormoon</span>
            </span>
          </h2>
          <p className="text-sm/6 text-gray-600">
            Create a free account or &nbsp;
            <Link
              href="/auth/logIn"
              className="text-indigo-600 hover:text-indigo-500"
            >
              log in
            </Link>
            &nbsp;if you already have one.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6 ">
            <FormField
              label="First Name"
              name="first_name"
              type="text"
              required
              register={register}
              error={errors?.first_name}
            />
            <FormField
              label="Last Name"
              name="last_name"
              type="text"
              required
              register={register}
              error={errors?.last_name}
            />
            <FormField
              label="Email"
              name="email"
              type="email"
              required
              register={register}
              error={errors?.email}
            />
            <FormField
              label="Gender"
              name="gender"
              type="radio"
              required
              options={["Male", "Female", "Other"]}
              register={register}
              error={errors?.gender}
            />
            <FormField
              label="Date of Birth"
              name="date_of_birth"
              type="date"
              register={register}
              error={errors?.date_of_birth}
            />
            <FormField
              label="Password"
              name="password"
              type="password"
              required
              register={register}
              error={errors?.password}
            />
            <FormField
              label="Confirm Password"
              name="confirm_password"
              type="password"
              required
              register={register}
              error={errors?.confirm_password}
            />
          </div>
          <div className="mt-6 flex items-center justify-end gap-x-6">
            <button
              type="button"
              className="cursor-pointer rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white  hover:bg-green-500 "
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <LoaderIcon className="animate-spin" /> &nbsp; Submitting...
                </span>
              ) : (
                "Sign Up"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
