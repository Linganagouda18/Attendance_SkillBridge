import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Student from "./Student";
import Trainer from "./Trainer";
import Institution from "./Institution";
import Manager from "./Manager";
import Officer from "./Officer";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  if (!user) return <div>Login first</div>;

  switch (user.role) {
    case "student": return <Student />;
    case "trainer": return <Trainer />;
    case "institution": return <Institution />;
    case "manager": return <Manager />;
    case "officer": return <Officer />;
    default: return <div>No role</div>;
  }
}