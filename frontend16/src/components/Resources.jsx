import React from "react";
// import "./Resource.css";

// Video and article data
const videos = [
  {
    title: "Fertilization",
    url: "https://youtu.be/HuWCwyRiaUI?si=BMAOe6B0OCaI2A_i",
    img: "https://img.youtube.com/vi/HuWCwyRiaUI/0.jpg",
    desc: "Discover the fascinating process of fertilization, where a sperm meets an egg and a new life begins."
  },
  {
    title: "Pregnancy",
    url: "https://youtu.be/XEfnq4Q4bfk?si=U3CyEBRS_Zl-JRU8",
    img: "https://img.youtube.com/vi/XEfnq4Q4bfk/0.jpg",
    desc: "Learn about pregnancy, how your body changes, and how your baby develops."
  },
  {
    title: "Month by Month",
    url: "https://youtu.be/8BH7WFmRs-E?si=YK9MDlV5q_vv4B_m",
    img: "https://img.youtube.com/vi/8BH7WFmRs-E/0.jpg",
    desc: "Track your pregnancy month by month and see what to expect at every stage."
  },
  {
    title: "Labor and Delivery",
    url: "https://youtu.be/Szm-TxgXhGU?si=H3uxkv54pZp6aaYe",
    img: "https://img.youtube.com/vi/Szm-TxgXhGU/0.jpg",
    desc: "Understand the stages of labor and what hResourcesens during delivery."
  },
  {
    title: "Stages of Labor",
    url: "https://youtu.be/qtYYb7fjQtE?si=rUqHL441zeQ_npSq",
    img: "https://img.youtube.com/vi/qtYYb7fjQtE/0.jpg",
    desc: "A detailed look at each stage of labor and how to prepare."
  },
  {
    title: "First Trimester",
    url: "https://youtu.be/E0i7NQsJdWY?si=Mj8ih5---SVRBiNV",
    img: "https://img.youtube.com/vi/E0i7NQsJdWY/0.jpg",
    desc: "What to expect during the first trimester of pregnancy."
  },
  {
    title: "Second Trimester",
    url: "https://youtu.be/k_V8axPqI34?si=9gNvcgEUDQ7WziAt",
    img: "https://img.youtube.com/vi/k_V8axPqI34/0.jpg",
    desc: "Changes and developments during the second trimester."
  },
  {
    title: "Third Trimester",
    url: "https://youtu.be/n7BSXMvo3O4?si=7UaYt6AZ7BqBRIjQ",
    img: "https://img.youtube.com/vi/n7BSXMvo3O4/0.jpg",
    desc: "Final preparations and what to expect in the third trimester."
  },
  {
    title: "Breastfeeding",
    url: "https://youtu.be/qtYYb7fjQtE?si=rUqHL441zeQ_npSq",
    img: "https://img.youtube.com/vi/qtYYb7fjQtE/0.jpg",
    desc: "Tips and guidance for successful breastfeeding."
  }
];

const articles = [
  {
    title: "Nutrition during pregnancy",
    url: "https://www.who.int/tools/elena/interventions/nutrition-counselling-pregnancy",
    desc: "WHO guidance on optimal nutrition during pregnancy for a healthy mother and baby."
  },
  {
    title: "Preterm birth",
    url: "https://www.who.int/news-room/fact-sheets/detail/preterm-birth/",
    desc: "Learn about preterm birth, its causes, and how to reduce risks."
  },
  {
    title: "Maternal health",
    url: "https://www.who.int/health-topics/maternal-health",
    desc: "Explore global resources and information on maternal health."
  },
  {
    title: "Pregnancy complications",
    url: "https://www.who.int/news/item/08-03-2025-many-pregnancy-related-complications-going-undetected-and-untreated--who",
    desc: "Understand common pregnancy complications and how to manage them."
  },
  {
    title: "Adolescent pregnancies",
    url: "https://www.who.int/news-room/fact-sheets/detail/adolescent-pregnancy",
    desc: "Key facts and guidance on adolescent pregnancies."
  },
  {
    title: "Anaemia in pregnant women",
    url: "https://www.who.int/data/nutrition/nlis/info/anaemia",
    desc: "Information about anaemia in pregnancy and how to prevent it."
  },
  {
    title: "Vaccination before and during pregnancy",
    url: "https://www.who.int/docs/librariesprovider2/default-document-library/factsheet_pregnancy.pdf?sfvrsn=89f4519b_2&download=true",
    desc: "Find out which vaccines are recommended before and during pregnancy."
  }
];

function Resources() {
  return (
    <div className="max-w-[950px] mx-auto p-6 font-['Segoe_UI'] bg-[#f9f9f9] text-[#333] min-h-screen">
      <header className="text-center mb-8">
        <h1 className="text-[#e07a5f] mb-2 text-[50px] font-bold">Pregnancy Tracker</h1>
        <p>Your journey, supported by knowledge.</p>
      </header>

      <section>
        <h2 className="text-[#3d405b] border-b-2 border-[#e07a5f] inline-block mb-4 text-base font-semibold">Educational Videos</h2>
        <div className="flex flex-wrap gap-4 mb-8">
          {videos.map((v, i) => (
            <a
              key={i}
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-[10px] shadow-[0_2px_10px_rgba(0,0,0,0.07)] text-inherit w-[280px] flex flex-col transition-transform duration-150 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_4px_16px_rgba(224,122,95,0.12)] no-underline"
            >
              <img
                src={v.img}
                alt={v.title}
                className="w-full h-[160px] object-cover rounded-t-[10px] block"
              />
              <div className="p-3.5">
                <h3 className="m-0 mb-2 text-[1.1em] text-[#3d405b] font-semibold">{v.title}</h3>
                <p className="m-0 text-[0.97em] text-[#555]">{v.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-[#3d405b] border-b-2 border-[#e07a5f] inline-block mb-4 text-base font-semibold">Helpful Articles</h2>
        <div className="flex flex-wrap gap-4 mb-8">
          {articles.map((a, i) => (
            <a
              key={i}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-[10px] shadow-[0_2px_10px_rgba(0,0,0,0.07)] text-inherit w-[280px] flex flex-col transition-transform duration-150 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_4px_16px_rgba(224,122,95,0.12)] no-underline"
            >
              <div className="bg-gradient-to-r from-[#e07a5f] to-[#f2cc8f] text-white font-bold text-[1.1em] px-4 pt-4 pb-3 rounded-t-[10px] shadow-[0_2px_6px_rgba(0,0,0,0.15)] tracking-wide min-h-[48px] flex items-center">
                {a.title}
              </div>
              <div className="p-3.5">
                <p className="m-0 text-[0.97em] text-[#555]">{a.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <footer className="text-center mt-8 text-[#888] text-[0.95em]">
        <p>&copy; {new Date().getFullYear()} Pregnancy Tracker. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Resources;