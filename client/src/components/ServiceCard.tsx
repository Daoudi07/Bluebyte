import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  price?: string;
  description: string;
  icon: ReactNode;
  delay?: number;
  featured?: boolean;
}

export default function ServiceCard({ title, price, description, icon, delay = 0, featured = false }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <Card className={cn(
        "h-full border-2 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl",
        featured ? "border-accent shadow-accent/10" : "border-transparent hover:border-slate-200"
      )}>
        <CardHeader className="flex flex-col items-center text-center space-y-4 pb-2">
          <div className={cn(
            "p-4 rounded-2xl mb-2 transition-colors",
            featured ? "bg-accent/10 text-accent" : "bg-primary/5 text-primary group-hover:bg-primary/10"
          )}>
            {icon}
          </div>
          <CardTitle className="text-2xl font-black uppercase tracking-tight">{title}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          {price && (
            <div className="mb-3">
              <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">À partir de</span>
              <div className="text-4xl font-black text-slate-900 tracking-tighter">{price}</div>
            </div>
          )}
          <p className="text-slate-600 font-medium leading-relaxed">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
