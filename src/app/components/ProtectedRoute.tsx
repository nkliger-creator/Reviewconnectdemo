/**
 * This used to hide pages until you signed in. Now it just shows the page.
 * No login required!
 */
interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  return <>{children}</>;
}
