const systems = [
  "ECU động cơ / ECM","ABS / ESP","Túi khí SRS","Hộp số tự động",
  "Điều hòa A/C","BCM / thân xe","Khởi động","Hệ thống sạc",
  "Đèn chiếu sáng","Cửa kính / khóa cửa","Quạt làm mát","Hệ thống nhiên liệu"
];
const $ = id => document.getElementById(id);
$("showSystems").addEventListener("click", () => {
  const make = $("make").value.trim();
  const model = $("model").value.trim();
  const year = $("year").value.trim();
  const engine = $("engine").value.trim();
  if (!model || !year) { alert("Mày nhập dòng xe và năm sản xuất trước nhé."); return; }
  $("vehicleTitle").textContent = `${make} ${model} ${year}${engine ? " · " + engine : ""}`;
  $("systems").innerHTML = "";
  systems.forEach(name => {
    const btn = document.createElement("button");
    btn.className = "system";
    btn.textContent = "⚡ " + name;
    btn.addEventListener("click", () => {
      $("systemTitle").textContent = name;
      $("systemsPanel").classList.add("hidden");
      $("detailPanel").classList.remove("hidden");
      window.scrollTo({top:0,behavior:"smooth"});
    });
    $("systems").appendChild(btn);
  });
  $("detailPanel").classList.add("hidden");
  $("systemsPanel").classList.remove("hidden");
  $("systemsPanel").scrollIntoView({behavior:"smooth",block:"start"});
});
$("back").addEventListener("click", () => {
  $("detailPanel").classList.add("hidden");
  $("systemsPanel").classList.remove("hidden");
});
$("docs").addEventListener("change", event => {
  const files = [...event.target.files];
  const list = $("docList");
  if (!files.length) return;
  list.textContent = "";
  files.forEach(file => {
    const item = document.createElement("div");
    item.className = "doc";
    item.textContent = `${file.name} · ${(file.size/1024/1024).toFixed(2)} MB`;
    list.appendChild(item);
  });
  const note = document.createElement("p");
  note.textContent = "Danh sách trên chỉ hiển thị các tệp vừa chọn; tính năng lưu lâu dài sẽ được bổ sung ở bản tiếp theo.";
  list.appendChild(note);
});
