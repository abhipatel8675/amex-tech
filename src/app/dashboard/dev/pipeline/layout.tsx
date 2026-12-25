import "./workspace.css";
export const metadata = { title: "Freelancer bidding" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="studio">
      <div className="workspace">{children}</div>
    </div>
  );
}
