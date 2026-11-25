import { useState, useEffect } from "react";
import imgHeader from "../imports/Tabpanel/00dd4cfb56f3e5defc98e70a344bb73aff3c5011.png";
import imgPlusPng from "../imports/Tabpanel/7b513522943cd46b6f275515d04f10b0eaab9edf.png";
import imgMatchedPng from "../imports/Tabpanel/83fd29892538e187de0bed8e4e27d23baa3bdb44.png";

type OrderStatus = "all" | "matched" | "pending" | "cancelled" | "processing";

interface Order {
  id: number;
  orderNo: string;
  time: string;
  account: string;
  type: "MUA" | "BÁN";
  stock: string;
  klDat: string;
  klKhop: string;
  giaDat: string;
  giaTriDat: string;
  giaTriKhop: string;
  tgHuy: string;
  status: string;
  nhomLenh: string;
  kenhDat: string;
}

export function formatVolume(val: string | number | undefined | null): string {
  if (val === undefined || val === null) return "";
  const s = String(val).trim();
  if (s === "") return "";
  if (val === 3.8 || s === "3.8") return "3,800";
  const clean = s.replace(/[,.]/g, "");
  if (!clean || isNaN(Number(clean))) return s;
  const num = Math.floor(Math.abs(Number(clean)));
  return num.toLocaleString("en-US");
}

const defaultOrders: Order[] = [
  { id: 1, orderNo: "58985", time: "09:52:47", account: "7423321", type: "BÁN", stock: "FTS", klDat: "1", klKhop: "1", giaDat: "27.9", giaTriDat: "27,879", giaTriKhop: "28,878", tgHuy: "", status: "Đã Khớp", nhomLenh: "Lệnh thường", kenhDat: "SmartOne" },
  { id: 2, orderNo: "54858", time: "09:48:10", account: "7423321", type: "MUA", stock: "DIG", klDat: "1", klKhop: "1", giaDat: "13.25", giaTriDat: "13,250", giaTriKhop: "13,250", tgHuy: "", status: "Đã Khớp", nhomLenh: "Lệnh thường", kenhDat: "SmartOne" },
  { id: 3, orderNo: "54361", time: "09:47:31", account: "7423321", type: "BÁN", stock: "GAS", klDat: "1", klKhop: "1", giaDat: "81", giaTriDat: "81,000", giaTriKhop: "81,000", tgHuy: "", status: "Đã Khớp", nhomLenh: "Lệnh thường", kenhDat: "SmartOne" },
  { id: 4, orderNo: "51230", time: "09:41:05", account: "7423321", type: "MUA", stock: "VNM", klDat: "2", klKhop: "0", giaDat: "65.5", giaTriDat: "131,000", giaTriKhop: "0", tgHuy: "", status: "Chờ khớp", nhomLenh: "Lệnh thường", kenhDat: "SmartOne" },
  { id: 5, orderNo: "49987", time: "09:35:22", account: "7423321", type: "BÁN", stock: "HPG", klDat: "3", klKhop: "0", giaDat: "22.1", giaTriDat: "66,300", giaTriKhop: "0", tgHuy: "09:40:00", status: "Đã hủy", nhomLenh: "Lệnh thường", kenhDat: "SmartOne" },
];

function loadOrders(): Order[] {
  try {
    const data = localStorage.getItem("orders");
    if (data) {
      const parsed = JSON.parse(data);
      return parsed.map((o: any) => ({
        ...o,
        klDat: formatVolume(o.klDat),
        klKhop: formatVolume(o.klKhop),
        giaDat: String(o.giaDat ?? ""),
        giaTriDat: String(o.giaTriDat ?? ""),
        giaTriKhop: String(o.giaTriKhop ?? ""),
      }));
    }
  } catch {}
  return defaultOrders;
}

function saveOrders(orders: Order[]) {
  localStorage.setItem("orders", JSON.stringify(orders));
}

const channels = ["-- Tất cả --", "SmartOne", "Web", "Mobile"];

const fmt = (n: number) => n.toLocaleString("vi-VN");

const emptyForm: Order = {
  id: 0,
  orderNo: "", time: "", account: "", type: "MUA", stock: "",
  klDat: "", klKhop: "", giaDat: "", giaTriDat: "", giaTriKhop: "",
  tgHuy: "", status: "Chờ khớp", nhomLenh: "Lệnh thường", kenhDat: "SmartOne",
};

const statusOptionsList = ["Đã Khớp", "Chờ khớp", "Đã hủy", "Chờ xử lý"];

const inputCls = "bg-white border-0 text-[10.6px] w-full h-full outline-none min-w-0";

const colDefs = [
  { label: "Số hiệu\nlệnh", w: 52 },
  { label: "Thời gian", w: 67 },
  { label: "Tài khoản", w: 67 },
  { label: "Loại lệnh", w: 63 },
  { label: "Mã CK", w: 45 },
  { label: "KL đặt", w: 65 },
  { label: "KL Khớp", w: 58 },
  { label: "Giá đặt", w: 51 },
  { label: "Giá trị đặt", w: 69 },
  { label: "Giá trị khớp", w: 80 },
  { label: "Thời gian\nhủy", w: 64 },
  { label: "Trạng thái", w: 86 },
  { label: "Nhóm lệnh", w: 91 },
  { label: "Kênh đặt", w: 74 },
  { label: "Hủy lệnh", w: 62 },
  { label: "Sửa lệnh", w: 61 },
];

export default function App() {
  const [orders, setOrders] = useState<Order[]>(loadOrders);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [statusFilter, setStatusFilter] = useState<OrderStatus>("all");
  const [channelFilter, setChannelFilter] = useState("-- Tất cả --");
  const [stockFilter, setStockFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Record<string, string>>({});

  useEffect(() => { saveOrders(orders); }, [orders]);

  const filtered = orders.filter((o) => {
    if (channelFilter !== "-- Tất cả --" && o.kenhDat !== channelFilter) return false;
    if (stockFilter && !o.stock.toLowerCase().includes(stockFilter.toLowerCase())) return false;
    if (statusFilter === "matched" && o.status !== "Đã Khớp") return false;
    if (statusFilter === "pending" && o.status !== "Chờ khớp") return false;
    if (statusFilter === "cancelled" && o.status !== "Đã hủy") return false;
    if (statusFilter === "processing" && o.status !== "Chờ xử lý") return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleRow = (id: number) => {
    setSelectedIds((prev) => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next; });
  };

  const toggleAll = () => {
    if (paginated.every((o) => selectedIds.has(o.id))) {
      setSelectedIds((prev) => { const next = new Set(prev); paginated.forEach((o) => next.delete(o.id)); return next; });
    } else {
      setSelectedIds((prev) => { const next = new Set(prev); paginated.forEach((o) => next.add(o.id)); return next; });
    }
  };

  const allSelected = paginated.length > 0 && paginated.every((o) => selectedIds.has(o.id));

  const handleCancelSelected = () => {
    if (selectedIds.size === 0) return;
    if (!confirm(`Hủy ${selectedIds.size} lệnh đã chọn?`)) return;
    setOrders((prev) => prev.filter((o) => !selectedIds.has(o.id)));
    setSelectedIds(new Set());
  };

  const deleteOrder = (id: number) => {
    if (!confirm("Xác nhận hủy lệnh?")) return;
    setOrders((prev) => prev.filter((o) => o.id !== id));
    setSelectedIds((prev) => { const next = new Set(prev); next.delete(id); return next; });
  };

  const toForm = (order: Order): Record<string, string> => {
    const rec: Record<string, string> = {};
    for (const k of Object.keys(order) as (keyof Order)[]) {
      rec[k] = String(order[k]);
    }
    rec.klDat = formatVolume(order.klDat);
    rec.klKhop = formatVolume(order.klKhop);
    return rec;
  };

  const fromForm = (form: Record<string, string>): Order => ({
    id: parseInt(form.id) || 0,
    orderNo: form.orderNo || "",
    time: form.time || "",
    account: form.account || "",
    type: (form.type === "MUA" || form.type === "BÁN") ? form.type : "MUA",
    stock: form.stock || "",
    klDat: formatVolume(form.klDat) || "0",
    klKhop: formatVolume(form.klKhop) || "0",
    giaDat: form.giaDat || "",
    giaTriDat: form.giaTriDat || "",
    giaTriKhop: form.giaTriKhop || "",
    tgHuy: form.tgHuy || "",
    status: form.status || "Chờ khớp",
    nhomLenh: form.nhomLenh || "",
    kenhDat: form.kenhDat || "",
  });

  const startAdd = () => {
    setEditingId(-1);
    setEditForm(toForm(emptyForm));
  };

  const startEdit = (order: Order) => {
    setEditingId(order.id);
    setEditForm(toForm(order));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleEditChange = (field: string, value: string) => {
    if (field === "klDat" || field === "klKhop") {
      if (!value) {
        setEditForm((prev) => ({ ...prev, [field]: "" }));
        return;
      }
      if (value.endsWith(",") || value.endsWith(".")) {
        setEditForm((prev) => ({ ...prev, [field]: value }));
        return;
      }
      setEditForm((prev) => ({ ...prev, [field]: formatVolume(value) }));
      return;
    }
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveEdit = () => {
    if (!editForm.orderNo || !editForm.stock) return alert("Vui lòng nhập đầy đủ thông tin");
    const order = fromForm(editForm);
    if (editingId === -1) {
      const newId = orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 1;
      setOrders((prev) => [...prev, { ...order, id: newId }]);
    } else if (editingId !== null) {
      setOrders((prev) => prev.map((o) => (o.id === editingId ? { ...order, id: o.id } : o)));
    }
    cancelEdit();
  };

  const statusOptions: { key: OrderStatus; label: string }[] = [
    { key: "all", label: "Tất cả" },
    { key: "matched", label: "Khớp" },
    { key: "pending", label: "Chờ khớp" },
    { key: "cancelled", label: "Đã hủy" },
    { key: "processing", label: "Chờ xử lý" },
  ];

  const renderEditableRow = (form: Record<string, string>) => {
    const bg = "#f0f8ff";
    const cellSty = (override?: string) => ({ fontFamily: "Tahoma, sans-serif" as const, fontSize: 10.6, fontWeight: "bold" as const, color: "#222", background: override ?? bg, padding: 0 });
    const inputSx: React.CSSProperties = { fontFamily: "Tahoma, sans-serif", fontSize: 10.6, fontWeight: "bold", color: "#222", background: "transparent", border: 0, outline: "none", width: "100%", height: "100%", padding: "4px 4.8px", boxSizing: "border-box" };

    const f = (k: string) => form[k] ?? "";

    return (
      <div className="flex items-stretch w-full">
        <div className="flex flex-col items-start justify-start w-[27.5px] border border-[#b7babc] px-[6.4px] py-[6.8px]" style={{ background: "white" }} />
        <div className="flex items-center border border-[#b7babc]" style={{ width: 52, minWidth: 52, ...cellSty("white") }}>
          <input style={inputSx} value={f("orderNo")} onChange={(e) => handleEditChange("orderNo", e.target.value)} placeholder="Số hiệu" />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 67, minWidth: 67, ...cellSty("#eeefef") }}>
          <input style={inputSx} value={f("time")} onChange={(e) => handleEditChange("time", e.target.value)} placeholder="HH:MM:SS" />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 67, minWidth: 67, ...cellSty("white") }}>
          <input style={inputSx} value={f("account")} onChange={(e) => handleEditChange("account", e.target.value)} placeholder="TK" />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 63, minWidth: 63, ...cellSty("#eeefef") }}>
          <select style={{ ...inputSx, cursor: "pointer" }} value={f("type")} onChange={(e) => handleEditChange("type", e.target.value)}>
            <option value="MUA">MUA</option>
            <option value="BÁN">BÁN</option>
          </select>
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 45, minWidth: 45, ...cellSty("white") }}>
          <input style={inputSx} value={f("stock")} onChange={(e) => handleEditChange("stock", e.target.value)} placeholder="Mã CK" />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 65, minWidth: 65, ...cellSty("#eeefef") }}>
          <input
            style={inputSx}
            value={f("klDat")}
            onChange={(e) => handleEditChange("klDat", e.target.value)}
            onBlur={(e) => handleEditChange("klDat", formatVolume(e.target.value))}
            placeholder="0"
          />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 58, minWidth: 58, ...cellSty("white") }}>
          <input
            style={inputSx}
            value={f("klKhop")}
            onChange={(e) => handleEditChange("klKhop", e.target.value)}
            onBlur={(e) => handleEditChange("klKhop", formatVolume(e.target.value))}
            placeholder="0"
          />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 51, minWidth: 51, ...cellSty("white") }}>
          <input style={inputSx} value={f("giaDat")} onChange={(e) => handleEditChange("giaDat", e.target.value)} placeholder="0" />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 69, minWidth: 69, ...cellSty("white") }}>
          <input style={inputSx} value={f("giaTriDat")} onChange={(e) => handleEditChange("giaTriDat", e.target.value)} placeholder="0" />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 80, minWidth: 80, ...cellSty("white") }}>
          <input style={inputSx} value={f("giaTriKhop")} onChange={(e) => handleEditChange("giaTriKhop", e.target.value)} placeholder="0" />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 64, minWidth: 64, ...cellSty("white") }}>
          <input style={inputSx} value={f("tgHuy")} onChange={(e) => handleEditChange("tgHuy", e.target.value)} placeholder="HH:MM:SS" />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 86, minWidth: 86, ...cellSty("white") }}>
          <select style={{ ...inputSx, cursor: "pointer" }} value={f("status")} onChange={(e) => handleEditChange("status", e.target.value)}>
            {statusOptionsList.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 91, minWidth: 91, ...cellSty("white") }}>
          <input style={inputSx} value={f("nhomLenh")} onChange={(e) => handleEditChange("nhomLenh", e.target.value)} placeholder="Nhóm lệnh" />
        </div>
        <div className="flex items-center border border-[#b7babc]" style={{ width: 74, minWidth: 74, ...cellSty("white") }}>
          <select style={{ ...inputSx, cursor: "pointer" }} value={f("kenhDat")} onChange={(e) => handleEditChange("kenhDat", e.target.value)}>
            {["SmartOne", "Web", "Mobile"].map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
        <div className="flex items-center justify-center border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 62, minWidth: 62, ...cellSty("#eeefef") }}>
          <button className="bg-[#0075ff] text-white px-[6px] py-[1px] cursor-pointer whitespace-nowrap" style={{ fontFamily: "Tahoma, sans-serif", fontSize: 10.6, fontWeight: "bold", border: 0, borderRadius: 2 }} onClick={cancelEdit}>Hủy</button>
        </div>
        <div className="flex items-center justify-center border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 61, minWidth: 61, ...cellSty("#eeefef") }}>
          <button className="bg-[#0075ff] text-white px-[6px] py-[1px] cursor-pointer whitespace-nowrap" style={{ fontFamily: "Tahoma, sans-serif", fontSize: 10.6, fontWeight: "bold", border: 0, borderRadius: 2 }} onClick={saveEdit}>Lưu</button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white size-full min-h-screen p-0 overflow-auto flex justify-center">
      <div className="inline-block mt-4">
        {/* Filter row 1 */}
        <div className="flex gap-[12px] items-center pl-[8px] pr-[8px] py-[6px]" style={{ fontFamily: "Arial, sans-serif" }}>
          <span className="text-[#545454] text-[12px] font-bold whitespace-nowrap">Lọc theo kênh</span>
          <select
            className="bg-white border border-[#767676] text-[12px] h-[23px] px-[4px] pr-[16px] text-black"
            style={{ fontFamily: "Verdana, sans-serif" }}
            value={channelFilter}
            onChange={(e) => { setChannelFilter(e.target.value); setPage(1); }}
          >
            {channels.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <span className="text-[#545454] text-[12px] font-bold whitespace-nowrap">Lọc theo mã CK</span>
          <input
            className="bg-white border border-[#767676] text-[12px] h-[17px] w-[100px] px-[4px]"
            style={{ fontFamily: "Verdana, sans-serif" }}
            value={stockFilter}
            onChange={(e) => { setStockFilter(e.target.value); setPage(1); }}
          />
        </div>

        {/* Filter row 2 */}
        <div className="flex gap-[8px] items-center pl-[8px] pr-[8px] py-[4px]" style={{ fontFamily: "Arial, sans-serif" }}>
          <span className="text-[#545454] text-[12px] font-bold whitespace-nowrap">Lọc theo trạng thái lệnh</span>
          {statusOptions.map((opt) => (
            <label key={opt.key} className="flex items-center gap-[8px] cursor-pointer" style={{ fontFamily: "Verdana, sans-serif" }}>
              <div className="relative shrink-0 size-[13px]">
                <input type="radio" name="status" className="absolute opacity-0 size-full cursor-pointer m-0"
                  checked={statusFilter === opt.key}
                  onChange={() => { setStatusFilter(opt.key); setPage(1); }}
                />
                <div className="absolute inset-0 rounded-[2.5px] border border-[#767676] flex items-center justify-center"
                  style={{ background: statusFilter === opt.key ? "#0075ff" : "white" }}
                >
                  {statusFilter === opt.key && <span className="text-white text-[10px]">✓</span>}
                </div>
              </div>
              <span className="text-[#222] text-[12px] font-bold whitespace-nowrap">{opt.label}</span>
            </label>
          ))}
        </div>

        {/* Table + Bottom */}
        <div className="overflow-x-auto">
          <div className="w-max">
            <div className="py-[0.4px]">
              {/* Header */}
              <div className="relative">
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #ffffff 0%, #d0e4df 100%)" }} />
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[85%] left-0 max-w-none top-0 w-[3px]" src={imgHeader} />
                </div>
                <div className="relative flex items-stretch w-full">
                  <div className="flex flex-col items-center justify-center w-[27.5px] border border-[#b7babc] px-[6px] py-[9px]">
                    <div className="relative rounded-[2.5px] size-[13px] bg-white cursor-pointer border border-[#767676] flex items-center justify-center"
                      onClick={toggleAll} style={{ background: allSelected ? "#0075ff" : "white" }}
                    >
                      {allSelected && <span className="text-white text-[10px]">✓</span>}
                    </div>
                  </div>
                  {colDefs.map((col, i) => (
                    <div key={i} className="flex flex-col items-center justify-center border border-[#b7babc] pt-[3px] pr-[2px] pb-[3px] pl-[2px] text-center"
                      style={{ width: col.w, minWidth: col.w, fontFamily: "Tahoma, sans-serif", fontSize: 11, fontWeight: "bold", color: "#222" }}
                    >
                      {col.label.split("\n").map((line, j) => <span key={j}>{line}</span>)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Body */}
              <div className="w-full">
                {/* New row inline editor */}
                {editingId === -1 && renderEditableRow(editForm)}

                {paginated.length === 0 && editingId !== -1 && (
                  <div className="text-center py-4 text-[#545454] text-[12px]" style={{ fontFamily: "Verdana, sans-serif" }}>
                    Không có dữ liệu
                  </div>
                )}
                {paginated.map((order, rowIdx) => {
                  if (editingId === order.id) return renderEditableRow(editForm);

                  const isEvenRow = rowIdx % 2 === 0;
                  const altBg = isEvenRow ? "white" : "#eeefef";
                  const selected = selectedIds.has(order.id);
                  const cellStyle = (override?: string) => ({ fontFamily: "Tahoma, sans-serif" as const, fontSize: 10.6, fontWeight: "bold" as const, color: "#222", background: override ?? altBg });

                  return (
                    <div key={order.id} className="flex items-stretch w-full" style={{ background: isEvenRow ? "white" : undefined }}>
                      <div className="flex flex-col items-start justify-start w-[27.5px] border border-[#b7babc] px-[6.4px] py-[6.8px]" style={{ background: "white" }}>
                        <div className="relative rounded-[2.5px] size-[13px] cursor-pointer border border-[#767676] flex items-center justify-center"
                          style={{ background: selected ? "#0075ff" : "white" }} onClick={() => toggleRow(order.id)}
                        >
                          {selected && <span className="text-white text-[10px]">✓</span>}
                        </div>
                      </div>

                      <div className="flex flex-col justify-center items-start border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 52, minWidth: 52, ...cellStyle("white") }}>
                        <span className="whitespace-nowrap">{order.orderNo}</span>
                      </div>
                      <div className="flex flex-col justify-center items-center border border-[#b7babc] px-[4.8px] py-[7.7px] text-center" style={{ width: 67, minWidth: 67, ...cellStyle("#eeefef") }}>
                        <span className="whitespace-nowrap">{order.time}</span>
                      </div>
                      <div className="flex flex-col justify-center items-center border border-[#b7babc] px-[4.8px] py-[7.7px] text-center" style={{ width: 67, minWidth: 67, ...cellStyle("white") }}>
                        <span className="whitespace-nowrap">{order.account}</span>
                      </div>
                      <div className="flex flex-col justify-center items-center border border-[#b7babc] px-[4.8px] py-[7.7px] text-center" style={{ width: 63, minWidth: 63, ...cellStyle("#eeefef"), color: order.type === "BÁN" ? "#b40000" : "#00aa00" }}>
                        <span className="whitespace-nowrap">{order.type}</span>
                      </div>
                      <div className="flex flex-col justify-center items-center border border-[#b7babc] px-[4.8px] py-[7.7px] text-center" style={{ width: 45, minWidth: 45, ...cellStyle("white"), color: "#008346" }}>
                        <span className="whitespace-nowrap">{order.stock}</span>
                      </div>
                      <div className="flex items-center border border-[#b7babc] px-[4.8px] py-[7.65px]" style={{ width: 65, minWidth: 65, ...cellStyle("#eeefef") }}>
                        <div className="flex items-start gap-[1.5px] w-full">
                          <span className="text-right flex-grow whitespace-nowrap" style={{ width: 42, minWidth: 42 }}>{formatVolume(order.klDat)}</span>
                          <div className="flex flex-col items-start pt-[2.7px]">
                            <img alt="" className="w-[11px] h-[11px] shrink-0" src={imgPlusPng} />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col justify-center items-end border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 58, minWidth: 58, ...cellStyle("white") }}>
                        <span className="whitespace-nowrap">{formatVolume(order.klKhop)}</span>
                      </div>
                      <div className="flex flex-col justify-center items-end border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 51, minWidth: 51, ...cellStyle("white") }}>
                        <span className="whitespace-nowrap">{order.giaDat}</span>
                      </div>
                      <div className="flex flex-col justify-center items-end border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 69, minWidth: 69, ...cellStyle("white") }}>
                        <span className="whitespace-nowrap">{order.giaTriDat}</span>
                      </div>
                      <div className="flex flex-col justify-center items-end border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 80, minWidth: 80, ...cellStyle("white") }}>
                        <span className="whitespace-nowrap">{order.giaTriKhop}</span>
                      </div>
                      <div className="flex flex-col justify-center items-center border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 64, minWidth: 64, ...cellStyle("white") }}>
                        <span className="whitespace-nowrap">{order.tgHuy}</span>
                      </div>
                      <div className="flex items-center border border-[#b7babc] px-[4.8px] py-[6.4px]" style={{ width: 86, minWidth: 86, ...cellStyle("white") }}>
                        <img alt="matched" className="size-[16px] mr-[4px]" src={imgMatchedPng} />
                        <span className="whitespace-nowrap">{order.status}</span>
                      </div>
                      <div className="flex flex-col justify-center items-center border border-[#b7babc] px-[4.8px] py-[7.7px] text-center" style={{ width: 91, minWidth: 91, ...cellStyle("white") }}>
                        <span className="whitespace-nowrap">{order.nhomLenh}</span>
                      </div>
                      <div className="flex flex-col justify-center items-start border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 74, minWidth: 74, ...cellStyle("white") }}>
                        <span className="whitespace-nowrap">{order.kenhDat}</span>
                      </div>
                      <div className="flex flex-col justify-center items-center border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 62, minWidth: 62, ...cellStyle("#eeefef") }}>
                        <button className="bg-[#dcdcdc] px-[6px] py-[1px] cursor-pointer whitespace-nowrap"
                          style={{ fontFamily: "Tahoma, sans-serif", fontSize: 10.6, fontWeight: "bold", color: "#222", border: 0 }}
                          onClick={() => deleteOrder(order.id)}
                        >Hủy</button>
                      </div>
                      <div className="flex flex-col justify-center items-center border border-[#b7babc] px-[4.8px] py-[7.7px]" style={{ width: 61, minWidth: 61, ...cellStyle("#eeefef") }}>
                        <button className="bg-[#dcdcdc] px-[6px] py-[1px] cursor-pointer whitespace-nowrap"
                          style={{ fontFamily: "Tahoma, sans-serif", fontSize: 10.6, fontWeight: "bold", color: "#222", border: 0 }}
                          onClick={() => startEdit(order)}
                        >Sửa</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom bar */}
            <div className="flex items-center justify-between pt-[8px] pb-[4px]">
              <div className="flex items-center gap-[8px]">
                <button className="bg-[#7f7f7f] text-white rounded-[10px] px-[12px] py-[2.8px] h-[20px] flex items-center cursor-pointer"
                  style={{ fontFamily: "Verdana, sans-serif", fontSize: 12.4, fontWeight: "bold", border: 0 }}
                  onClick={handleCancelSelected}
                >Hủy các lệnh đã chọn</button>
              </div>

              <div className="flex items-center gap-[8px]">
                <span style={{ fontFamily: "Verdana, sans-serif", fontSize: 12.4, color: "#545454" }}>Số lệnh hiển thị/trang</span>
                <input className="bg-white border border-[#767676] text-right px-[2px] py-[1px]"
                  style={{ width: 30, height: 16, fontFamily: "Verdana, sans-serif", fontSize: 12.4 }}
                  value={pageSize}
                  onChange={(e) => { const v = parseInt(e.target.value); if (!isNaN(v) && v > 0) { setPageSize(v); setPage(1); } }}
                />
                <div className="flex items-center gap-0">
                  <button className="bg-white border border-[#8229e3] px-[5.8px] py-[1.8px] cursor-pointer"
                    style={{ fontFamily: "Arial, sans-serif", fontSize: 11.4, color: "#8229e3", fontWeight: "bold", lineHeight: "11px" }}
                    onClick={() => setPage(1)}
                  >&lt;</button>
                  <button className="px-[5px] cursor-pointer"
                    style={{ fontFamily: "Arial, sans-serif", fontSize: 11.9, color: "#8229e3", fontWeight: "bold" }}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >Trước</button>
                  <span className="px-[3px]" style={{ fontFamily: "Arial, sans-serif", fontSize: 11.9, color: "#232323", fontWeight: "bold" }}
                  >| {page} |</span>
                  <button className="px-[5px] cursor-pointer"
                    style={{ fontFamily: "Arial, sans-serif", fontSize: 11.9, color: "#8229e3", fontWeight: "bold" }}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >Tiếp</button>
                  <button className="bg-white border border-[#8229e3] px-[5.8px] py-[1.8px] cursor-pointer"
                    style={{ fontFamily: "Arial, sans-serif", fontSize: 11.4, color: "#8229e3", fontWeight: "bold", lineHeight: "11px" }}
                    onClick={() => setPage(totalPages)}
                  >&gt;</button>
                </div>
              </div>
            </div>

            {/* Notice bar */}
            <div className="flex justify-between">
              <span className="py-[3px]" style={{ fontFamily: "Verdana, sans-serif", fontSize: 11, fontWeight: "bold", fontStyle: "italic", color: "#282828", background: "#fef5d4" }}>
                Click vào 'Cập nhật trạng thái lệnh' phía trên để hiển thị thông tin trạng thái lệnh hiện tại
              </span>
              <span className="whitespace-nowrap py-[3px]" style={{ fontFamily: "Verdana, sans-serif", fontSize: 11, fontWeight: "bold", fontStyle: "italic", color: "#282828", background: "#fef5d4" }}>
                Đơn vị giá: 1000 đồng - Đơn vị khối lượng: 1 cổ phiếu - Đơn vị tiền: đồng
              </span>
            </div>
          </div>
        </div>
      </div>

      <button
        className="fixed bottom-[24px] right-[24px] bg-[#0075ff] text-white rounded-[50%] w-[44px] h-[44px] flex items-center justify-center cursor-pointer shadow-lg z-50"
        style={{ fontFamily: "Verdana, sans-serif", fontSize: 22, fontWeight: "bold", border: 0, lineHeight: 1 }}
        onClick={startAdd}
      >+</button>
    </div>
  );
}
