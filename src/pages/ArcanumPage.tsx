import { Navigate, useParams } from "react-router-dom";
import { ArcanumExperience } from "../components/ArcanumExperience";

export function ArcanumPage() {
  const { id } = useParams();
  const numId = Number(id);

  if (!Number.isInteger(numId) || numId < 1 || numId > 22) {
    return <Navigate to="/" replace />;
  }

  return <ArcanumExperience initialId={numId} />;
}
