import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { login as setLogin } from "../store/authslice";
import authService from "../appwrite/auth";
import { Button, Input, Logo } from "./indecs";

export default function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    setError("");
    setSubmitting(true);
    try {
      await authService.createAccount(data);
      const userData = await authService.getCurrentUser();
      if (!userData) throw new Error("Account created, but the session could not be loaded. Please sign in.");
      dispatch(setLogin({ userData }));
      navigate("/", { replace: true });
    } catch (err) {
      setError(err?.message || "Unable to create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="flex w-full justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex justify-center"><Logo width="100px" /></div>
        <h1 className="text-center text-2xl font-bold text-slate-900">Create your account</h1>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already registered? <Link to="/login" className="font-semibold text-blue-600 hover:underline">Sign in</Link>
        </p>
        {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <Input label="Full name" autoComplete="name" placeholder="Your name" {...register("name", { required: "Name is required" })} />
          <Input label="Email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email", { required: "Email is required" })} />
          <Input label="Password" type="password" autoComplete="new-password" placeholder="At least 8 characters" {...register("password", { required: "Password is required", minLength: { value: 8, message: "Use at least 8 characters" } })} />
          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? "Creating account…" : "Create account"}
          </Button>
        </form>
      </div>
    </section>
  );
}
