/**
 * The not-found route remains intentionally unbuilt until the content layer
 * is complete. It still owns the primary page landmark required by the shell.
 */
function NotFound() {
  return <main id="main-content" />;
}

export default NotFound;
