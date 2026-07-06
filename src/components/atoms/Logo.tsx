import Image from "next/image"

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center ${className}`}>
      {/* Light Mode Logo */}
      <Image 
        src="/images/logo.png" 
        alt="Workflow Logo" 
        width={300}
        height={80}
        className="w-auto h-10 sm:h-12 lg:h-14 object-contain dark:hidden" 
        priority
      />
      {/* Dark Mode Logo */}
      <Image 
        src="/images/logo-dark.png" 
        alt="Workflow Logo (Dark)" 
        width={300}
        height={80}
        className="w-auto h-10 sm:h-12 lg:h-14 object-contain hidden dark:block" 
        priority
      />
    </div>
  )
}
