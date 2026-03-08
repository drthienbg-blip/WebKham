export default function Home() {
  const hospitals = [
    {
      name: "Bệnh viện Bạch Mai",
      city: "Hà Nội",
      link: "https://bachmai.gov.vn"
    },
    {
      name: "Bệnh viện Việt Đức",
      city: "Hà Nội",
      link: "https://benhvienvietduc.org"
    },
    {
      name: "Bệnh viện Chợ Rẫy",
      city: "TP HCM",
      link: "https://choray.vn"
    },
    {
      name: "Bệnh viện TNH Việt Yên",
      city: "Bắc Giang",
      link: "https://tnh.com.vn"
    }
  ];

  return (
    <div style={{padding:"40px",fontFamily:"Arial"}}>

      <h1>Đặt khám bệnh viện toàn quốc</h1>

      {hospitals.map((h, i) => (
        <div key={i} style={{
          border:"1px solid #ddd",
          padding:"15px",
          marginBottom:"10px",
          borderRadius:"8px"
        }}>

          <h3>{h.name}</h3>
          <p>{h.city}</p>

          <a href={h.link} target="_blank">
            <button>Đăng ký khám</button>
          </a>

        </div>
      ))}

    </div>
  );
}
