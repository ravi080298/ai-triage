interface ErrorDetails {
  title: string;
  description: string;
  badge: string;
  badgeColor: string;
}

export const ERROR_MAP: Record<number | string, ErrorDetails> = {
  400: {
    title: "Bad Request",
    description:
      "The request could not be understood by the server. Please check the URL or your input and try again.",
    badge: "400 Error",
    badgeColor: "bg-amber-100 text-amber-950 border-amber-300",
  },
  401: {
    title: "Authentication Required",
    description: "You need to log in to access this page or resource.",
    badge: "401 Unauthorized",
    badgeColor: "bg-amber-100 text-amber-950 border-amber-300",
  },
  403: {
    title: "Access Denied",
    description:
      "You don't have permission to access this page. If you believe this is a mistake, contact support.",
    badge: "403 Forbidden",
    badgeColor: "bg-rose-100 text-rose-950 border-rose-300",
  },
  404: {
    title: "Page Not Found",
    description:
      "Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or never existed.",
    badge: "404 Not Found",
    badgeColor: "bg-blue-100 text-blue-950 border-blue-300",
  },
  500: {
    title: "Internal Server Error",
    description:
      "Something went wrong on our end. We're already working to fix it. Please try again in a few moments.",
    badge: "500 Server Error",
    badgeColor: "bg-rose-100 text-rose-950 border-rose-300",
  },
  503: {
    title: "Service Unavailable",
    description:
      "Our system is currently undergoing maintenance or experiencing high load. Please check back shortly.",
    badge: "503 Maintenance",
    badgeColor: "bg-amber-100 text-amber-950 border-amber-300",
  },
  default: {
    title: "An Unexpected Error Occurred",
    description:
      "An unhandled error occurred. Please try refreshing the page or going back to the home screen.",
    badge: "Unexpected Error",
    badgeColor: "bg-slate-100 text-slate-900 border-slate-300",
  },
};
