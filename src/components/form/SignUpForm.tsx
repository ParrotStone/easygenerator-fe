import React, { useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface AuthFormProps {
  onSuccess: (token: string, user: any) => void;
}

const SignUpForm: React.FC<AuthFormProps> = ({ onSuccess }) => {
  const [form, setForm] = useState<SignUpFormState>({
    email: "",
    name: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    // Validation & API call will go here
  }, [form]);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
      <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
        Sign Up
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label className="flex items-center" htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
          />
        </div>

        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
          />
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter password"
          />

        </div>

        <div>
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <Input
            id="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm password"
          />
        </div>

        <Button type="submit" className="w-full mt-12">
          Create Account
        </Button>
      </form>

      <div className="flex justify-center items-center gap-1 mt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <button
          onClick={() => onSuccess}
          className="text-indigo-600 font-semibold hover:text-indigo-800"
        >
          Sign In
        </button>
      </div>
    </div>
  );
};

export default SignUpForm;
