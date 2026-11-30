import { cn } from "@/lib/utils";

type ContainerMDProps = React.ComponentPropsWithoutRef<"div">;
export function ContainerMD({
  className,
  children,
  ...props
}: ContainerMDProps) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-2", className)} {...props}>
      {children}
    </div>
  );
}
