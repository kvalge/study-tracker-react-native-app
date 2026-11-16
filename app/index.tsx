import { Redirect } from "expo-router";

/** Entry route: sends the user straight to the Subjects tab. */
export default function Index() {
  return <Redirect href="/subjects" />;
}
