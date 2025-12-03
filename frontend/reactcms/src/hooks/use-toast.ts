import { toast as sonnerToast, type ToastT } from "sonner"

type ToastProps = {
  title?: string
  description?: string
  variant?: "default" | "destructive" | "success" | "warning" | "info"
  action?: {
    label: string
    onClick: () => void
  }
  duration?: number
  icon?: React.ReactNode
  id?: string | number
}

type ToastFunction = {
  (props: ToastProps): string | number
  error: (props: Omit<ToastProps, 'variant'>) => string | number
  success: (props: Omit<ToastProps, 'variant'>) => string | number
  warning: (props: Omit<ToastProps, 'variant'>) => string | number
  info: (props: Omit<ToastProps, 'variant'>) => string | number
  dismiss: (toastId?: string | number) => void
}

const toastImpl = ({
  title,
  description,
  variant = "default",
  action,
  duration = 5000,
  icon,
  id,
}: ToastProps): string | number => {
  const toastId = id || Math.random().toString(36).substring(2, 11)
  
  const toastOptions = {
    id: toastId,
    duration,
    icon,
    action: action ? {
      label: action.label,
      onClick: action.onClick,
    } : undefined,
  }

  switch (variant) {
    case "destructive":
      return sonnerToast.error(title, {
        description,
        ...toastOptions,
      })
    case "success":
      return sonnerToast.success(title, {
        description,
        ...toastOptions,
      })
    case "warning":
      return sonnerToast.warning(title, {
        description,
        ...toastOptions,
      })
    case "info":
      return sonnerToast.info(title, {
        description,
        ...toastOptions,
      })
    default:
      return sonnerToast(title, {
        description,
        ...toastOptions,
      })
  }
}

// Add methods to the function
const toast = Object.assign(toastImpl, {
  error: (props: Omit<ToastProps, 'variant'>) => 
    toastImpl({ ...props, variant: 'destructive' }),
  success: (props: Omit<ToastProps, 'variant'>) => 
    toastImpl({ ...props, variant: 'success' }),
  warning: (props: Omit<ToastProps, 'variant'>) => 
    toastImpl({ ...props, variant: 'warning' }),
  info: (props: Omit<ToastProps, 'variant'>) => 
    toastImpl({ ...props, variant: 'info' }),
  dismiss: sonnerToast.dismiss
}) as ToastFunction

// Export the toast function
export { toast };

type UseToastReturn = {
  toast: typeof toast;
  dismiss: typeof sonnerToast.dismiss;
};

export const useToast = (): UseToastReturn => ({
  toast,
  dismiss: sonnerToast.dismiss,
});

export type Toast = ToastT;;
