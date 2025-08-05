"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { API_BASE_URL } from "@/constant/api";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";
import { MainScreen, usemainScreenStore } from "@/store/main";

const loginSchema = z.object({
  email: z.string().max(50, "Email less then 50 characters"),
  password: z
    .string()
    .min(8, "password must be more then 8 characters")
    .max(15, "password must be less then 15 characters"),
});

type LoginFormInput = z.infer<typeof loginSchema>;

function LoginPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const setAuthenticated = usemainScreenStore(
    (state: MainScreen) => state.setAuthenticated
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormInput) => {
    // console.log(data);
    try {
      setIsSubmitting(true);
      const res = await fetch(`${API_BASE_URL}/api/user/login`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (res.ok) {
        const response = await res.json();
        toast.success(response.message);
        setAuthenticated(true);
        router.push("/main");
      } else {
        const response = await res.json();
        // console.log(response);
        if (response.errors) {
          if (response.errors.email) {
            toast.error(response.errors.email.msg);
          } else if (response.errors.password) {
            toast.error(response.errors.password.msg);
          } else {
            toast.error(response.message || "an unknown eror occurs");
          }
        }
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else if (typeof error === "string") {
        toast.error(error);
      } else {
        toast.error("An unknown error occurred");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center flex-col items-center w-full h-screen">
      <h1 className="text-2xl font-bold text-amber-950 mb-10">Login</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="w-[300px] flex flex-col space-y-4">
          {/* 1 */}
          <div className="w-full space-y-2">
            <Label htmlFor="email">Enter Email:</Label>
            <Input type="email" {...register("email")} />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div className="w-full space-y-2 ">
            <Label htmlFor="password">Enter Password:</Label>
            <Input type="password" {...register("password")} />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>
          <Button
            disabled={isSubmitting}
            type="submit"
            className="bg-green-950 hover:bg-green-900"
          >
            {isSubmitting ? "Logging in..." : "login"}
          </Button>
        </div>
      </form>
      <p className="pt-4 text-green-950 ">
        Don&apos;t have an account?
        <Link href={"/signup"}>
          <Button
            className="font-bold text-green-900 hover:cursor-pointer"
            variant={"link"}
          >
            Sign Up
          </Button>
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
