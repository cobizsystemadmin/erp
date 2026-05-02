import { ErrorView } from '@/layouts/errorLayout.js'; 

export function renderRoot(contentHtml) {
  const root = document.getElementById("app-root");
  root.innerHTML = contentHtml;
}

export function renderError(code) {
    const errors = {
        401: {
            title: "Unauthorized Access",
            message: "You are not authorized to view this resource. Please sign in with the appropriate credentials and try again."
        },
        404: {
            title: "Page Not Found",
            message: "The page you are looking for could not be found. It may have been moved, removed, or the URL may be incorrect."
        },
        500: {
            title: "Server Error",
            message: "An unexpected error occurred on our end. Please try again later. If the issue persists, contact your system administrator."
        }
    };

    const error = errors[code] || {
        title: "Unexpected Error",
        message: "An unexpected error has occurred. Please try again or return to the previous page."
    };

    renderRoot(ErrorView(code, error.title, error.message));
}