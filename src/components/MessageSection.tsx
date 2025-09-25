import Image from "next/image"

export default function MessageSection( props: { title?: string } ) {
  return (
    <section 
      className="py-16 px-6 md:px-16 relative overflow-hidden"
      style={{
        backgroundImage: `url('/islamic-pattern.svg')`,
        backgroundRepeat: 'repeat',
        backgroundSize: '100px 100px',
        backgroundColor: '#e8dcc0'
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#e8dcc0]/90 to-[#f2e9d3]/90"></div>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Section */}
        <div className="order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2c1810] mb-6 font-serif">
            {props.title ?? 'অধ্যক্ষের বাণী'}
          </h2>
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-[#d4af37]/20">
            <p className="text-[#2c1810] leading-relaxed text-justify mb-4 text-base md:text-lg">
              আলহামদুলিল্লাহ, ওয়াসসালাতু ওয়াসসালামু আলা রাসূলিল্লাহ আমার খাঁটি- সর্বোচ্চ জাতি গঠনের উদ্দেশ্য 
              এ জাতির শিক্ষা, সংস্কৃতি, অর্থনীতি, রাজনীতির কর্মকাণ্ড মর্যাদার অনুকূল আচরণ। 
              তেমনি তুলনায় সহজেই ইস্যামী-আদর্শিক বুনিয়াদ  ইত্যাদির ইমারত তৈরী ক্ষেত্রে হরিশের অগ্রগতি যাই 
              ইসলামের নান্দনিক বৈশিষ্ট্য হাদিসের জীবন হবতে স্তরীভূতভাবে ৃইসলামী দৃশ্যমানতা ও কুটিলতা।
            </p>
            
            <p className="text-[#2c1810] leading-relaxed text-justify mb-4 text-base md:text-lg">
              আলহামদুলিল্লাহ, ওয়াসসালাতু ওয়াসসালামু আলা রাসূলিল্লাহ আমার খাঁটি- সর্বোচ্চ জাতি গঠনের উদ্দেশ্য 
              এ জাতির শিক্ষা, সংস্কৃতি, অর্থনীতি, রাজনীতির কর্মকাণ্ড মর্যাদার অনুকূল আচরণ। 
              তেমনি তুলনায় সহজেই ইস্যামী-আদর্শিক বুনিয়াদ  ইত্যাদির ইমারত তৈরী ক্ষেত্রে হরিশের অগ্রগতি যাই 
              ইসলামের নান্দনিক বৈশিষ্ট্য হাদিসের জীবন হবতে স্তরীভূতভাবে ৃইসলামী দৃশ্যমানতা ও কুটিলতা।
            </p>

            <p className="text-[#2c1810] leading-relaxed text-justify mb-6 text-base md:text-lg">
              আলহামদুলিল্লাহ, ওয়াসসালাতু ওয়াসসালামু আলা রাসূলিল্লাহ আমার খাঁটি- সর্বোচ্চ জাতি গঠনের উদ্দেশ্য 
              কুরআনের উদ্ধার হাতে ইসলামী সমাজ গঠনে আমরা অগ্রসর হবো ইনশাআল্লাহ। 
              মর্যাদর শেষ পূর্ণ সনামীয় মর্যাদা আমাদের অগ্রসর বলে আশাবাদী।
            </p>
            
            <div className="text-right">
              <p className="font-bold text-[#2c1810] text-lg">
                অধ্যক্ষ ড. মোঃ ফেয়জুর রহমান
              </p>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative">
            {/* Decorative Frame SVG as background */}
            <div 
              className="absolute inset-0 w-full h-full"
              style={{
                backgroundImage: `url('/decorative-frame.svg')`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'contain',
                backgroundPosition: 'center'
              }}
            ></div>
            
            {/* Image container with proper padding to fit inside frame */}
            <div className="relative p-12">
              <div className="bg-white rounded-lg overflow-hidden shadow-2xl border-4 border-[#d4af37]">
                <Image
                  src="/placeholder.svg" // Replace with your image path
                  alt="অধ্যক্ষ ড. মোঃ ফেয়জুর রহমান"
                  width={320}
                  height={400}
                  className="object-cover w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}