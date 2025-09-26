import MagicBento from "@/components/MagicBento";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import React from "react";

const AddressPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "আবাসন", isActive: true },
  ];
  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="text-center mb-6">
        <div className="inline-block">
          <h2
            className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-[#8b6914] to-[#d4af37] bg-clip-text text-transparent"
          >
            আবাসন
          </h2>
          <div className="h-1 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full mx-auto w-20"></div>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
          আমাদের আবাসন সাথে পরিচিত হন
        </p>
      </div>
      <div className="flex flex-row items-center justify-center gap-6 mb-12">
        <MagicBento
          textAutoHide={true}
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={300}
          particleCount={12}
          glowColor="132, 0, 255"
        />
        <p className="max-w-2xl text-gray-700 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Necessitatibus beatae nam, delectus odio fugiat excepturi voluptatem.
          Adipisci voluptates assumenda eius. Iste non quaerat modi tempora,
          esse ad vero perspiciatis voluptate harum est temporibus neque iusto
          culpa. Consectetur repellendus veritatis mollitia consequatur,
          reprehenderit id temporibus. Doloribus quos in quaerat ipsa, cumque
          iure nostrum possimus? Quaerat suscipit ad ducimus sed delectus velit,
          eius sint amet et labore deleniti provident quod distinctio
          perspiciatis molestias, laudantium officiis eum doloremque porro
          aspernatur ipsam. Illo eligendi delectus officiis amet cupiditate
          facilis aliquam et molestias rerum praesentium quis quisquam fuga, sit
          reiciendis eveniet impedit vel sequi saepe.
        </p>
      </div>
    </div>
  );
};

export default AddressPage;
