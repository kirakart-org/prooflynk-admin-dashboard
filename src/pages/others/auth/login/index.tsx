import { ApiError } from "@/api/client";
import { PageMeta } from "@/components/shared/page-meta";
import ProoflynkLogo from "@/components/shared/prooflynk-logo";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useAuth } from "@/contexts/auth-context";
import { EyeCloseIcon, EyeIcon } from "@/icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Navigate, useLocation, useNavigate } from "react-router";
import { loginSchema, type LoginFormData } from "./schema";

export default function LoginPage() {
  const { login, isAuthenticated, isBootstrapping } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
    mode: "onTouched",
  });

  if (!isBootstrapping && isAuthenticated) {
    return <Navigate to="/overview" replace />;
  }

  const onSubmit = async (data: LoginFormData) => {
    setApiError(null);
    try {
      await login(data.email, data.password, data.remember);
      const from =
        (location.state as { from?: string } | null)?.from ?? "/overview";
      void navigate(from, { replace: true });
    } catch (error) {
      setApiError(
        error instanceof ApiError
          ? error.detail
          : "Unable to sign in. Please try again.",
      );
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B1120] px-4 py-10">
      <PageMeta
        title="Login | Prooflynk Super Admin"
        description="Sign in to the Prooflynk Super Admin dashboard."
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,91,255,0.22),_transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.16),_transparent_36%)]" />
      <div className="relative w-full max-w-md rounded-3xl border border-[#253247] bg-[#151F30] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:p-8">
        <ProoflynkLogo />
        <h1 className="mt-8 text-2xl font-semibold text-slate-50">
          Super Admin sign in
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Use your Prooflynk administrator credentials to continue.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 space-y-5"
          noValidate
        >
          <Field data-invalid={Boolean(errors.email)}>
            <FieldLabel className="mb-1.5 block text-slate-200">Email</FieldLabel>
            <Input
              {...register("email")}
              type="email"
              autoComplete="username"
              placeholder="admin@prooflynk.app"
              className="border-[#253247] bg-[#0B1120] text-slate-100"
              aria-invalid={errors.email ? "true" : undefined}
            />
            <FieldError errors={[errors.email]} />
          </Field>

          <Field data-invalid={Boolean(errors.password)}>
            <FieldLabel className="mb-1.5 block text-slate-200">
              Password
            </FieldLabel>
            <InputGroup className="border-[#253247] bg-[#0B1120]">
              <InputGroupInput
                {...register("password")}
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="text-slate-100"
                aria-invalid={errors.password ? "true" : undefined}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-xs"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-slate-400"
                >
                  {showPassword ? (
                    <EyeIcon className="text-current" />
                  ) : (
                    <EyeCloseIcon className="text-current" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.password]} />
          </Field>

          <Field orientation="horizontal" className="w-auto items-center gap-3">
            <Controller
              control={control}
              name="remember"
              render={({ field }) => (
                <Checkbox
                  id="remember-admin"
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                />
              )}
            />
            <FieldLabel
              htmlFor="remember-admin"
              className="cursor-pointer font-normal text-slate-300"
            >
              Remember me on this device
            </FieldLabel>
          </Field>

          {apiError && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {apiError}
            </p>
          )}

          <Button
            className="w-full bg-[#635BFF] hover:bg-[#564ee6]"
            size="lg"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
}
