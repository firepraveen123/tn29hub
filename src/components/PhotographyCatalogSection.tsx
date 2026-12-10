"use client";

import {
  Camera,
  Video,
  Frame,
  Sparkles,
  CalendarCheck,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";

const photographyServices = [
  {
    name: "Wedding Photography",
    img: "https://images.openai.com/static-rsc-4/Mi-NFXEzFdkO-Eppae4tzJZ6ephBOFK7D5t7yrFKaJsiY0RVCyU1tpAkaV1lEepRJ53yWgzPamOxgm6WSHW5XVw1QmWV4yye3R9ATRNmLME0eDp0VkKiwR5jPPS0soOBOsRYg5IO6COuZW6BCtu3VMKpPzCnBl0sp7J7tUlfJ9A?purpose=inline",
  },
  {
    name: "Pre-Wedding Shoot",
    img: "https://images.openai.com/static-rsc-4/uAST22j-TNEJNhsUynDoVCQKShX_myztuEJtMrDefZ1q7T4YtSOMBBEwB-8E15i2t317bY22bjyqSjAW9VKQbIZ5fwQQ_znmMYoryImQVVO3jhwSb8tXpdr2uKlfiMnZV3sg2mq4AEJp8unLwVS29vhe-5FbHcn3tPAZz7CCd3U?purpose=inline",
  },
  {
    name: "Maternity Shoot",
    img: "https://images.openai.com/static-rsc-4/O3W4ClPemyPJGcuF4cD0zi6KaTTSp_5rK5zfhAFBDwvTS4QdA3T52yH7mkTQDJ7p8OszAVt2LGQLbnV_6kQRnNGm6VKBKfdUnmF09SKBTZVS99835DI7AWdQrnRMU38M3PDB43BSto1ebdQSegjCfbbgomXmmuprWjJe8kfdHDo?purpose=inline",
  },
  {
    name: "Newborn Photography",
    img: "https://images.openai.com/static-rsc-4/AwUILF46ZZTnVdB8fRqBKaZcGbwWBpatBFPLbmINOckAgc4BlRO5KJKLatrNs0oeUeGVT6jK9_bqIZfKzF4pMcwI5SepS_AWveR0plse3vKX1hDVLFOm5DNXDanxfBjMFNP8CD9rECFb1dYV23lYkmFLfPkoGJ9RGg9HppLIQCo?purpose=inline",
  },
  {
    name: "Birthday Photography",
    img: "https://images.openai.com/static-rsc-4/bFZvgq5L4pJ930yQfRzYgDeMNFXLoar5pmTElW_WRH0wRV2l5ETNnUAM4sEQFCBJIPpQO8TeCpKBnm0I1xIJWqa8tCYAwC_ZQE_wFLcVPZWAUPUJl8YlqQTaqiXJacZJtue0hXx4R8vTbbX3HxWi7RhSTA6a8-In9J3HKaZBWOk?purpose=inline",
  },
  {
    name: "Family Photography",
    img: "https://images.openai.com/static-rsc-4/5H_Ro2jf1rUDUg5iilMqJprR_-qx0vKDl6lBLmgZsQyqWV6OX8npHqZF1I27yUnTgHPGRucZTXi4wTnFAnY9vZfVN3y00ZMnujTa9EOutBB9r48zyDoDBKxX4iihpDVZnelMnyrUJJ39WEcVgM7aKKYUCr9_4GEg2ngKWExiyHk?purpose=inline",
  },
  {
    name: "Fashion Photography",
    img: "https://images.openai.com/static-rsc-4/6n6aMm8ESjiCMCIXTHpTvP3qALK3hdYxKEuCLxoiKErAOzks7NGjfCkBJw9bvr40xysJKF0ThQ2UiOkKVWxq9UwdhxPni4WTgcIckyM3gcTj9RML98V2-4V3vUOv9KM0Z-JzpFO-sr-lCLeaom3X-uB1QGnrfQP2l6M6Z1nYj2QYZ-Ij7fl6Y0ID6gsJDVms?purpose=inline",
  },
  {
    name: "Product Photography",
    img: "https://images.openai.com/static-rsc-4/wA-pOpNR16XAjes2DA4Fqv8zsaWdBnweb0VZEyKY41fgl0wFZrGAJxLRecPKT2FahBPA5-lyfMn55bzMdGZkJyQuq6MU7Es9VOjDgbhOLZoUZivfcRgSIk6MV_QiGb1itd50jrKXBAxh5jYCpTjve31lqbtrItXCpPFIweGpdvw?purpose=inline",
  },
];

const videographyServices = [
  {
    name: "Wedding Videography",
    img: "https://images.openai.com/static-rsc-4/_ytbWuB3Fy3FZm90z_Q5sB8zDMnfhprnJQ02Vwymxzm-ndMY_Ju2AkgKFtCdbUqV8vwdZwbUUREXdH5XQUdTi3NpBvwV66n7j_maDRvfpbwOlt4VPN1IjTpJODyezXFX-32dtxcs2Qvl2J9BkUA8tjcP5alO0e2lGkYd97daj_E?purpose=inline",
  },
  {
    name: "Drone Photography",
    img: "https://images.openai.com/static-rsc-4/0a8KQIFrJbnB557-_yvze7h4PHlnB5cIL_Htjx9ec9Mx7c5_bnqCMriTzw7WsZFhgJor5OL75X1u0Y1BEGD27cPrgGEG3VDj1Wwkc9YL1BHz4HTh4JTWa0XgXNhluzj2EDfjFTn4D-Opp7mIC67TjCjjPS29l67WGYGfYAX92go?purpose=inline",
  },
  {
    name: "Cinematic Videos",
    img: "https://images.openai.com/static-rsc-4/rUSYa7wN3ksRXttlo0Lo8n0An8TLUbur3zDXX-0E5aEOvdjDvt-L98fIvEXJ5ShCJTJsuyxC3B_GLbAKGuABgbOptmx9i5MASmPDpM1tY615he2tX9kCJx8Ug7DF6lSB_la6SCUM9Vf8p3vlzvmWh4u9FJe89D-cdmJiwDe41vM?purpose=inline",
  },
  {
    name: "360° Video",
    img: "https://images.openai.com/static-rsc-4/M89lUNAn_JHW_MbfrS8oV1kDurYJFvDx8CKBuStw1NbXLwcU6mqV8yHLt8OamMQe7AsHud-_n1xxYp7U2zc3RYvhQPde9wYP6huBIk3ICS8bx3BXZwAm2CiQ2NJUtHNXWfLqLQDAUdDkkqhbzsXVe7we39vXDYPFi0ucygMzJBg?purpose=inline",
  },
  {
    name: "Live Streaming",
    img: "https://images.openai.com/static-rsc-4/asooHgqw9o9c_6IJPw8MvQVZ6hbYhOCsICIASoxdjjKE1RQVeagocPZ567sOSpWbHA8rGtyIHSWOzPHnZnpW_UcJ99Pb1Dx45eJZbtjGJ-0Jm8xTteBh1Xa7Xnp6MBlsAFGnZ1lZLnsxwS5DmWgmMyHpiFv8tVd7ZEXG6YZMIfA?purpose=inline",
  },
  {
    name: "Candid Photography",
    img: "https://images.openai.com/static-rsc-4/pavEVbLLV_lN6wI4IzkzzFUuoLfKR6NDnj9sQS65Dvekse38WX6_M1XQRVSQvhcAdutsWH26BZnWUnOSHltqIyV0Rt6kdMnjcvsBQOyGm-ssosKs97o9xsbQVZXfd0exXqwvuHblqcaq_dsvhj4zfVHO0FIXbxYqlo8E6PSAalU?purpose=inline",
  },
];

const frameServices = [
  {
    name: "Customized Photo Frames",
    img: "https://images.openai.com/static-rsc-4/CeewPL1LqE3dZtN1jxxS6kcVj6zfsGl2orR_GO1uD5SsqH-Z7rAZg8vbvlGYAifblnpBDdsHQUGQuUBTzbMs6VqhlMP_MJrH3eQRaH0YM9IrF_3N_czuJ69iflol9b6erFlyvpZfIfS1vc8BhqF1ehfa4753PGrHqE66SOwf8WM?purpose=inline",
  },
  {
    name: "Canvas Frames",
    img: "https://images.openai.com/static-rsc-4/Mpp2w-Yt3Jk5tE0pwnqXFA2oHy9ixngLfn7GhwNFn_1vr_Au7w-mDRiw1bsALCtqkSaAIzd0JFvtHL0ibYru2i4iHvwujPpKM2SRGD14aMwOow5SadgxSAsJAe7mZfSOG0CnLXGcIBHZT_EIIYj9Z3P3_ivpshZ2l_wPINAc33U?purpose=inline",
  },
  {
    name: "Collage Frames",
    img: "https://images.openai.com/static-rsc-4/tzm92iYoHGSm6M4PZdjKLrZ4prB1xRBeDQ5uYxtBeW0t7P5etRBd7VisTWGHyHs48dlTDFzfhtMZ03QOnEkR7x4HXB7FsyhEK9I8MvscoGIIHj58sMr06wRGzoKSAniqphYK_XyrR1KEWAXzejsTtB8nWPI_5UdCmU65LkOGOT8?purpose=inline",
  },
  {
    name: "Acrylic Frames",
    img: "https://images.openai.com/static-rsc-4/-YX8_qzebloWYddbcbdgCvHO3caYw_rYY0Uf8R48VaOkNm8s6UIlF9e235SYsIoZOhZ42HwHZV20aC_JiMSFfCJokUxDmVhTjX91OCvc8psOCHav77ojhRdxw3K_o1mz6bkBzCeIrk9RIQO3e3PSFtWHlD5AOPlu_iY2x7sCU5Y?purpose=inline",
  },
  {
    name: "Wedding Albums",
    img: "https://images.openai.com/static-rsc-4/TM8gwmNZE_EZTmnpqPc4LzM5foCN38ue0Lr8EUbzZ1FzgnyJHQdapTfHGhH6wVhLdcifh3GwoesuW_x7YEFQZDAYP6xE2yBMQ1-99Fq1K2UeUjOc9kQoMXENAg-Rk2Gfd-oBk15quCjJMpbnWz41dua7DuVkJ-33dPcf9o0UUfs?purpose=inline",
  },
  {
    name: "Personalized Photo Gifts",
    img: "https://images.openai.com/static-rsc-4/K0lvdu2-wMUXb_zEpwkuDFa4FZWiekfUlv224BccC0TwlBbQVpuaIQcquEd_JZeV6aXGhyWS4cArXqjC8BhgZ98SxwYPBKvYcM-IbKb4yI0Htmg-cp_YSdWEJVdXPfugNU_r-dLDkO8VG0j1c9EGEL_cMt9VRqOlqNnxLiDL5MQ?purpose=inline",
  },
];

const eventTypes = [
  "Marriage / Wedding Events",
  "Engagement Ceremony",
  "Reception",
  "Pre-Wedding Shoot",
  "Post-Wedding Shoot",
  "Birthday Parties",
  "Baby Shower",
  "Naming Ceremony",
  "Cradle Ceremony",
  "Housewarming Ceremony",
  "Anniversary Celebration",
  "Corporate Events",
  "School and College Functions",
  "Farewell Events",
  "Religious Functions",
  "Cultural Programs",
  "Family Functions",
  "Outdoor Events",
];

const editingServices = [
  "Photo Editing",
  "Wedding Album Designing",
  "Video Editing",
  "Cinematic Video Editing",
  "Photo Retouching",
  "Background Removal",
  "Wedding Invitation Design",
  "Digital Invitation Videos",
  "Save the Date Videos",
  "Reels and Instagram Videos",
  "Photo Restoration",
  "Old Photo Colourization",
];

const creativeServices = [
  "Tattoo Design & Tattoo Services",
  "Customized T-Shirts",
  "Personalized Gifts",
  "Logo Design",
  "Flex and Banner Printing",
  "Event Photo Booth",
  "360° Photo Booth",
  "Wedding Decoration Photography Coordination",
];

const bookingSteps = [
  {
    title: "Select a service",
    desc: "Choose wedding photography, pre-wedding, event, or framing.",
  },
  {
    title: "Choose a package",
    desc: "Review available packages, services, and transparent pricing.",
  },
  {
    title: "Submit event details",
    desc: "Share your event date, venue, location, and contact details.",
  },
  {
    title: "Discuss requirements",
    desc: "Our team contacts you to confirm coverage and custom needs.",
  },
  {
    title: "Confirm booking",
    desc: "Approve the quotation and lock in your event date.",
  },
  {
    title: "Complete service",
    desc: "Photography, editing, printing, and on-time delivery.",
  },
];

function ServiceImageGrid({
  items,
}: {
  items: { name: string; img: string }[];
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {items.map((item) => (
        <div
          key={item.name}
          className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden hover:shadow-lg transition-all flex flex-col"
        >
          <div className="h-36 sm:h-44 w-full bg-slate-100 overflow-hidden">
            <img
              src={item.img}
              alt={item.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2">
            <h3 className="font-heading-h3 text-xs sm:text-sm font-bold text-neutral-900">
              {item.name}
            </h3>
            <a
              href={`https://wa.me/918760661182?text=${encodeURIComponent(
                `Hi TN29 Happy Frame, I want to book / get a quote for ${item.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-label-code font-bold text-brand-orange hover:underline shrink-0 inline-flex items-center gap-1"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Book</span>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PhotographyCatalogSection() {
  return (
    <section
      className="w-full py-16 sm:py-24 bg-white relative overflow-hidden border-t border-slate-200/80"
      id="photography-catalog"
    >
      <div className="w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
        {/* 1. Photography Services */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-3">
            <Camera className="w-3.5 h-3.5 text-brand-orange" />
            <span>1. Photography Services</span>
          </div>
          <h2 className="font-heading-h2 text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight mb-6">
            Studio &amp; Event Photography
          </h2>
          <ServiceImageGrid items={photographyServices} />
        </div>

        {/* 2. Camera & Videography Services */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-3">
            <Video className="w-3.5 h-3.5 text-brand-orange" />
            <span>2. Camera &amp; Videography Services</span>
          </div>
          <h2 className="font-heading-h2 text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight mb-6">
            Cinematic Films, Drone &amp; Live Streaming
          </h2>
          <ServiceImageGrid items={videographyServices} />
        </div>

        {/* 3. Photo Frames & Printing */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-3">
            <Frame className="w-3.5 h-3.5 text-brand-orange" />
            <span>3. Photo Frames &amp; Printing</span>
          </div>
          <h2 className="font-heading-h2 text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight mb-6">
            Custom Frames, Albums &amp; Photo Gifts
          </h2>
          <ServiceImageGrid items={frameServices} />
        </div>

        {/* 4. Event Coverage */}
        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-3">
            <CalendarCheck className="w-3.5 h-3.5 text-brand-orange" />
            <span>Event Photography &amp; Videography</span>
          </div>
          <h3 className="font-heading-h3 text-xl sm:text-2xl font-extrabold text-neutral-900 mb-4">
            All Events We Cover
          </h3>
          <div className="flex flex-wrap gap-2">
            {eventTypes.map((ev) => (
              <span
                key={ev}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium text-neutral-800"
              >
                {ev}
              </span>
            ))}
          </div>
        </div>

        {/* 5. Editing & Creative Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              <span>Editing &amp; Design Services</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {editingServices.map((srv) => (
                <div key={srv} className="flex items-start gap-2 text-sm text-neutral-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{srv}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-label-code font-bold uppercase tracking-wider text-neutral-700 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              <span>Other Creative Services</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {creativeServices.map((srv) => (
                <div key={srv} className="flex items-start gap-2 text-sm text-neutral-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                  <span>{srv}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 6. Customer Booking Process */}
        <div>
          <h3 className="font-heading-h3 text-xl sm:text-2xl font-extrabold text-neutral-900 mb-6 text-center">
            Customer Booking Process
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookingSteps.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex items-start gap-3.5"
              >
                <span className="w-8 h-8 rounded-xl bg-brand-orange text-white font-label-code text-xs font-bold flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <h4 className="font-heading-h3 text-sm sm:text-base font-bold text-neutral-900">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

