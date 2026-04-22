import { useState, useEffect } from 'react';
import { AlertCircle, Smartphone } from 'lucide-react';

interface CanvasWrapperProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const CanvasWrapper = ({ children, fallback }: CanvasWrapperProps) => {
  const [webglSupported, setWebglSupported] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        setWebglSupported(!!gl);
      } catch (e) {
        setWebglSupported(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkWebGL();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 bg-muted/20 rounded-lg">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!webglSupported) {
    return fallback || (
      <div className="flex flex-col items-center justify-center h-64 bg-muted/20 rounded-lg p-4 text-center">
        <Smartphone className="w-8 h-8 text-muted-foreground mb-2" />
        <AlertCircle className="w-6 h-6 text-yellow-500 mb-2" />
        <p className="text-sm text-muted-foreground mb-1">3D content requires WebGL support</p>
        <p className="text-xs text-muted-foreground">Please try updating your browser or device</p>
      </div>
    );
  }

  return <>{children}</>;
};
