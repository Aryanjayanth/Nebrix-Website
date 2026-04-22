import { Github, MessageCircle, Download } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 mt-32">
      <div className="container py-12 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <img 
              src="/nebrix-logo.png" 
              alt="Nebrix" 
              className="w-8 h-8 rounded-lg shadow-glow-sm"
            />
            <span className="font-bold text-lg">Nebrix</span>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm">
            The next generation of simple, powerful game creation. Built with C++, OpenGL, and Lua 5.4.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/docs" className="hover:text-primary">Documentation</Link></li>
            <li><Link to="/roadmap" className="hover:text-primary">Roadmap</Link></li>
            <li><a href="https://github.com/Puppyrjcw/Nebrix/releases" target="_blank" rel="noreferrer" className="hover:text-primary">Download</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Community</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="https://github.com/Puppyrjcw/Nebrix" target="_blank" rel="noreferrer" className="hover:text-primary inline-flex items-center gap-2"><Github className="w-3.5 h-3.5"/> GitHub</a></li>
            <li><a href="https://discord.com/invite/XTa4GwaJFY" target="_blank" rel="noreferrer" className="hover:text-primary inline-flex items-center gap-2"><MessageCircle className="w-3.5 h-3.5"/> Discord</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50">
        <div className="container py-6 text-xs text-muted-foreground flex flex-col md:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Nebrix. All rights reserved.</p>
          <p>Made by <span className="text-primary font-semibold shadow-glow-sm">Aryan Jayanth</span> for Nebrix.</p>
        </div>
      </div>
    </footer>
  );
};
