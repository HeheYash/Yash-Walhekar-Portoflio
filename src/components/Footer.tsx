import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-muted-foreground text-sm font-mono">
          <Shield className="w-4 h-4 text-primary" />
          <span>© 2025 Yash Walhekar</span>
        </div>
        <p className="text-xs text-muted-foreground font-mono">
          Secured. Delivered. Verified.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
