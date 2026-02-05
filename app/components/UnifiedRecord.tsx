import Image from "next/image";
import { brandConfig } from "../config/brand";

export default function UnifiedRecord() {
    if (!brandConfig.unifiedRecord) return null;

    return (
        <section id="tech" className="pt-32 pb-20 md:pt-40 md:pb-32 bg-white overflow-hidden scroll-mt-20">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-2xl md:text-5xl lg:text-6xl font-medium text-slate-900 mb-8 md:mb-20 tracking-tight max-w-4xl mx-auto leading-snug md:leading-tight">
                    {brandConfig.unifiedRecord.subtitle}
                </h2>

                <div className="relative w-full max-w-5xl mx-auto aspect-video">
                    <div className="absolute inset-0 flex items-center justify-center ">
                        <Image
                            src={brandConfig.unifiedRecord.image}
                            alt="Unified Patient Record Network"
                            width={1200}
                            height={600}
                            className="object-contain w-full h-full "
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
