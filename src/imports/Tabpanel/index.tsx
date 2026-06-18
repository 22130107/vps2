import imgHeader from "./00dd4cfb56f3e5defc98e70a344bb73aff3c5011.png";
import imgPlusPng from "./7b513522943cd46b6f275515d04f10b0eaab9edf.png";
import imgMatchedPng from "./83fd29892538e187de0bed8e4e27d23baa3bdb44.png";

function Container1() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[3.95px] py-[0.5px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Verdana:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">
          <p className="leading-[14.4px]">-- Tất cả --</p>
        </div>
      </div>
    </div>
  );
}

function ItemOptions() {
  return (
    <div className="bg-white content-stretch flex h-[23px] items-center pl-[4.8px] pr-[16.8px] py-px relative shrink-0" data-name="Item → Options">
      <div aria-hidden className="absolute border border-[#767676] border-solid inset-0 pointer-events-none" />
      <Container1 />
    </div>
  );
}

function ItemInput() {
  return (
    <div className="bg-white h-[17.6px] relative shrink-0 w-[100px]" data-name="Item → Input">
      <div aria-hidden className="absolute border border-[#767676] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex gap-[12.1px] items-center pl-[8px] pr-[657.16px] relative shrink-0 w-[1067px]" data-name="List">
      <div className="[word-break:break-word] flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#545454] text-[12px] whitespace-nowrap">
        <p className="leading-[16.8px]">Lọc theo kênh</p>
      </div>
      <ItemOptions />
      <div className="[word-break:break-word] flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#545454] text-[12px] whitespace-nowrap">
        <p className="leading-[16.8px]">Lọc theo mã CK</p>
      </div>
      <ItemInput />
    </div>
  );
}

function Item() {
  return (
    <div className="h-[14.4px] relative shrink-0 w-[70.19px]" data-name="Item">
      <div className="absolute bg-[#0075ff] left-[6.11px] rounded-[2.5px] size-[13px] top-[-1px]" data-name="Input" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Verdana:Bold',sans-serif] justify-center leading-[0] left-[25.23px] not-italic text-[#222] text-[12px] top-[7.2px] whitespace-nowrap">
        <p className="leading-[16.8px]">{`Tất cả `}</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="h-[14.4px] relative shrink-0 w-[59.66px]" data-name="Item">
      <div className="absolute bg-white border border-[#767676] border-solid left-[2px] rounded-[2.5px] size-[13px] top-[-1px]" data-name="Input" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Verdana:Bold',sans-serif] justify-center leading-[0] left-[21.11px] not-italic text-[#222] text-[12px] top-[7.2px] whitespace-nowrap">
        <p className="leading-[16.8px]">{`Khớp `}</p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="h-[14.4px] relative shrink-0 w-[88.04px]" data-name="Item">
      <div className="absolute bg-white border border-[#767676] border-solid left-[2px] rounded-[2.5px] size-[13px] top-[-1px]" data-name="Input" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Verdana:Bold',sans-serif] justify-center leading-[0] left-[21.12px] not-italic text-[#222] text-[12px] top-[7.2px] whitespace-nowrap">
        <p className="leading-[16.8px]">{`Chờ khớp `}</p>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="h-[14.4px] relative shrink-0 w-[72.21px]" data-name="Item">
      <div className="absolute bg-white border border-[#767676] border-solid left-[2px] rounded-[2.5px] size-[13px] top-[-1px]" data-name="Input" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Verdana:Bold',sans-serif] justify-center leading-[0] left-[21.11px] not-italic text-[#222] text-[12px] top-[7.2px] whitespace-nowrap">
        <p className="leading-[16.8px]">{`Đã hủy `}</p>
      </div>
    </div>
  );
}

function Item4() {
  return (
    <div className="h-[14.4px] relative shrink-0 w-[83.64px]" data-name="Item">
      <div className="absolute bg-white border border-[#767676] border-solid left-[2px] rounded-[2.5px] size-[13px] top-[-1px]" data-name="Input" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Verdana:Bold',sans-serif] justify-center leading-[0] left-[21.12px] not-italic text-[#222] text-[12px] top-[7.2px] whitespace-nowrap">
        <p className="leading-[16.8px]">Chờ xử lý</p>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pl-[8px] pr-[509.25px] relative shrink-0 w-[1067px]" data-name="List">
      <div className="[word-break:break-word] flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#545454] text-[12px] whitespace-nowrap">
        <p className="leading-[16.8px]">Lọc theo trạng thái lệnh</p>
      </div>
      <Item />
      <Item1 />
      <Item2 />
      <Item3 />
      <Item4 />
    </div>
  );
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[11.7px] pl-[8.25px] pr-[6.25px] pt-[9.3px] relative shrink-0 w-[27.5px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="bg-white relative rounded-[2.5px] shrink-0 size-[13px]" data-name="Input">
        <div aria-hidden className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]" />
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[3.4px] relative shrink-0 w-[52.81px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal] mb-0">Số hiệu</p>
        <p className="leading-[normal]">lệnh</p>
      </div>
    </div>
  );
}

function Cell2() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[67.96px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Thời gian</p>
      </div>
    </div>
  );
}

function Cell3() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[67.88px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Tài khoản</p>
      </div>
    </div>
  );
}

function Cell4() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[63.49px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Loại lệnh</p>
      </div>
    </div>
  );
}

function Cell5() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[45.56px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Mã CK</p>
      </div>
    </div>
  );
}

function Cell6() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[46.23px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">KL đặt</p>
      </div>
    </div>
  );
}

function Cell7() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[58.35px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">KL Khớp</p>
      </div>
    </div>
  );
}

function Cell8() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[51.03px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Giá đặt</p>
      </div>
    </div>
  );
}

function Cell9() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[69.36px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Giá trị đặt</p>
      </div>
    </div>
  );
}

function Cell10() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[80.3px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Giá trị khớp</p>
      </div>
    </div>
  );
}

function Cell11() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[3.4px] relative shrink-0 w-[64.58px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal] mb-0">Thời gian</p>
        <p className="leading-[normal]">hủy</p>
      </div>
    </div>
  );
}

function Cell12() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[86.51px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Trạng thái</p>
      </div>
    </div>
  );
}

function Cell13() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[91.59px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Nhóm lệnh</p>
      </div>
    </div>
  );
}

function Cell14() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[74.21px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Kênh đặt</p>
      </div>
    </div>
  );
}

function Cell15() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[62.09px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Hủy lệnh</p>
      </div>
    </div>
  );
}

function Cell16() {
  return (
    <div className="content-stretch flex flex-col items-center px-[2.8px] py-[10.2px] relative shrink-0 w-[61.76px]" data-name="Cell">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Sửa lệnh</p>
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Row">
      <Cell />
      <Cell1 />
      <Cell2 />
      <Cell3 />
      <Cell4 />
      <Cell5 />
      <Cell6 />
      <Cell7 />
      <Cell8 />
      <Cell9 />
      <Cell10 />
      <Cell11 />
      <Cell12 />
      <Cell13 />
      <Cell14 />
      <Cell15 />
      <Cell16 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Header">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #ffffff 0%, #d0e4df 100%)" }} />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-[85.29%] left-0 max-w-none top-0 w-[0.28%]" src={imgHeader} />
        </div>
      </div>
      <Row />
    </div>
  );
}

function Data() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[9.2px] pl-[6.4px] pr-[8.1px] pt-[6.79px] relative shrink-0 w-[27.5px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="bg-white relative rounded-[2.5px] shrink-0 size-[13px]" data-name="Input">
        <div aria-hidden className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]" />
      </div>
    </div>
  );
}

function Data1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[52.81px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] whitespace-nowrap">
        <p className="leading-[normal]">58985</p>
      </div>
    </div>
  );
}

function Data2() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[67.96px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">09:52:47</p>
      </div>
    </div>
  );
}

function Data3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[67.88px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">7423321</p>
      </div>
    </div>
  );
}

function Data4() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[63.49px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b40000] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">BÁN</p>
      </div>
    </div>
  );
}

function Data5() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[45.56px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008346] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">FTS</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-[27.31px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">1</p>
      </div>
    </div>
  );
}

function PlusPng() {
  return (
    <div className="relative shrink-0 size-[11px]" data-name="plus.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPlusPng} />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[2.69px] relative shrink-0 w-[8.6px]" data-name="Container">
      <PlusPng />
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[1.52px] items-start relative size-full">
        <Container3 />
        <Container4 />
      </div>
    </div>
  );
}

function Data6() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-start px-[4.8px] py-[7.65px] relative shrink-0 w-[46.23px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <Container2 />
    </div>
  );
}

function Data7() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[58.35px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">1</p>
      </div>
    </div>
  );
}

function Data8() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[51.03px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">27.9</p>
      </div>
    </div>
  );
}

function Data9() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[69.36px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">27,900</p>
      </div>
    </div>
  );
}

function Data10() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[80.3px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">27,900</p>
      </div>
    </div>
  );
}

function MatchedPng() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="matched.png">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMatchedPng} />
      </div>
    </div>
  );
}

function Data11() {
  return (
    <div className="bg-white content-stretch flex items-start pb-[6.4px] pt-[6.59px] px-[4.8px] relative shrink-0 w-[86.51px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <MatchedPng />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] whitespace-nowrap">
        <p className="leading-[normal]">{` Đã Khớp`}</p>
      </div>
    </div>
  );
}

function Data12() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[91.59px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Lệnh thường</p>
      </div>
    </div>
  );
}

function Data13() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[74.21px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] whitespace-nowrap">
        <p className="leading-[normal]">SmartOne</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="bg-[#dcdcdc] relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Hủy</p>
        </div>
      </div>
    </div>
  );
}

function Data14() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[62.09px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <Link />
    </div>
  );
}

function Link1() {
  return (
    <div className="bg-[#dcdcdc] relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Sửa</p>
        </div>
      </div>
    </div>
  );
}

function Data15() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[61.76px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <Link1 />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Row">
      <Data />
      <Data1 />
      <Data2 />
      <Data3 />
      <Data4 />
      <Data5 />
      <Data6 />
      <Data7 />
      <Data8 />
      <Data9 />
      <Data10 />
      <div className="bg-white h-[28.99px] relative shrink-0 w-[64.58px]" data-name="Data">
        <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      </div>
      <Data11 />
      <Data12 />
      <Data13 />
      <Data14 />
      <Data15 />
    </div>
  );
}

function Data16() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[9.2px] pl-[6.4px] pr-[8.1px] pt-[6.79px] relative shrink-0 w-[27.5px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="bg-white relative rounded-[2.5px] shrink-0 size-[13px]" data-name="Input">
        <div aria-hidden className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]" />
      </div>
    </div>
  );
}

function Data17() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[52.81px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] whitespace-nowrap">
        <p className="leading-[normal]">54858</p>
      </div>
    </div>
  );
}

function Data18() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[67.96px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">09:48:10</p>
      </div>
    </div>
  );
}

function Data19() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[67.88px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">7423321</p>
      </div>
    </div>
  );
}

function Data20() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[63.49px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">MUA</p>
      </div>
    </div>
  );
}

function Data21() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[45.56px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008346] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">DIG</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-[27.31px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">1</p>
      </div>
    </div>
  );
}

function PlusPng1() {
  return (
    <div className="relative shrink-0 size-[11px]" data-name="plus.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPlusPng} />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.01px] pt-[2.68px] relative shrink-0 w-[8.6px]" data-name="Container">
      <PlusPng1 />
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[1.52px] items-start relative size-full">
        <Container6 />
        <Container7 />
      </div>
    </div>
  );
}

function Data22() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-start px-[4.8px] py-[7.65px] relative shrink-0 w-[46.23px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <Container5 />
    </div>
  );
}

function Data23() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[58.35px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">1</p>
      </div>
    </div>
  );
}

function Data24() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[51.03px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">13.25</p>
      </div>
    </div>
  );
}

function Data25() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[69.36px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">13,250</p>
      </div>
    </div>
  );
}

function Data26() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[80.3px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">13,250</p>
      </div>
    </div>
  );
}

function MatchedPng1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="matched.png">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMatchedPng} />
      </div>
    </div>
  );
}

function Data27() {
  return (
    <div className="bg-white content-stretch flex items-start pb-[6.41px] pt-[6.58px] px-[4.8px] relative shrink-0 w-[86.51px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <MatchedPng1 />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] whitespace-nowrap">
        <p className="leading-[normal]">{` Đã Khớp`}</p>
      </div>
    </div>
  );
}

function Data28() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[91.59px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Lệnh thường</p>
      </div>
    </div>
  );
}

function Data29() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[74.21px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] whitespace-nowrap">
        <p className="leading-[normal]">SmartOne</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="bg-[#dcdcdc] relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Hủy</p>
        </div>
      </div>
    </div>
  );
}

function Data30() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[62.09px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <Link2 />
    </div>
  );
}

function Link3() {
  return (
    <div className="bg-[#dcdcdc] relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Sửa</p>
        </div>
      </div>
    </div>
  );
}

function Data31() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.7px] pt-[7.69px] px-[4.8px] relative shrink-0 w-[61.76px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <Link3 />
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Row">
      <Data16 />
      <Data17 />
      <Data18 />
      <Data19 />
      <Data20 />
      <Data21 />
      <Data22 />
      <Data23 />
      <Data24 />
      <Data25 />
      <Data26 />
      <div className="bg-white h-[28.99px] relative shrink-0 w-[64.58px]" data-name="Data">
        <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      </div>
      <Data27 />
      <Data28 />
      <Data29 />
      <Data30 />
      <Data31 />
    </div>
  );
}

function Data32() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[9.21px] pl-[6.4px] pr-[8.1px] pt-[6.78px] relative shrink-0 w-[27.5px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="bg-white relative rounded-[2.5px] shrink-0 size-[13px]" data-name="Input">
        <div aria-hidden className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]" />
      </div>
    </div>
  );
}

function Data33() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[52.81px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] whitespace-nowrap">
        <p className="leading-[normal]">54361</p>
      </div>
    </div>
  );
}

function Data34() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[67.96px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">09:47:31</p>
      </div>
    </div>
  );
}

function Data35() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[67.88px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">7423321</p>
      </div>
    </div>
  );
}

function Data36() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[63.49px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b40000] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">BÁN</p>
      </div>
    </div>
  );
}

function Data37() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[45.56px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008346] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">GAS</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-[27.31px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">1</p>
      </div>
    </div>
  );
}

function PlusPng2() {
  return (
    <div className="relative shrink-0 size-[11px]" data-name="plus.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPlusPng} />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.01px] pt-[2.68px] relative shrink-0 w-[8.6px]" data-name="Container">
      <PlusPng2 />
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[1.52px] items-start relative size-full">
        <Container9 />
        <Container10 />
      </div>
    </div>
  );
}

function Data38() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-start px-[4.8px] py-[7.65px] relative shrink-0 w-[46.23px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <Container8 />
    </div>
  );
}

function Data39() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[58.35px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">1</p>
      </div>
    </div>
  );
}

function Data40() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[51.03px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">81</p>
      </div>
    </div>
  );
}

function Data41() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[69.36px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">81,000</p>
      </div>
    </div>
  );
}

function Data42() {
  return (
    <div className="bg-white content-stretch flex flex-col items-end pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[80.3px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">81,000</p>
      </div>
    </div>
  );
}

function MatchedPng2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="matched.png">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMatchedPng} />
      </div>
    </div>
  );
}

function Data43() {
  return (
    <div className="bg-white content-stretch flex items-start pb-[6.41px] pt-[6.58px] px-[4.8px] relative shrink-0 w-[86.51px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <MatchedPng2 />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] whitespace-nowrap">
        <p className="leading-[normal]">{` Đã Khớp`}</p>
      </div>
    </div>
  );
}

function Data44() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[91.59px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[normal]">Lệnh thường</p>
      </div>
    </div>
  );
}

function Data45() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[74.21px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] whitespace-nowrap">
        <p className="leading-[normal]">SmartOne</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="bg-[#dcdcdc] relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Hủy</p>
        </div>
      </div>
    </div>
  );
}

function Data46() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[62.09px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <Link4 />
    </div>
  );
}

function Link5() {
  return (
    <div className="bg-[#dcdcdc] relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Tahoma:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#222] text-[11px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Sửa</p>
        </div>
      </div>
    </div>
  );
}

function Data47() {
  return (
    <div className="bg-[#eeefef] content-stretch flex flex-col items-center pb-[7.71px] pt-[7.68px] px-[4.8px] relative shrink-0 w-[61.76px]" data-name="Data">
      <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      <Link5 />
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Row">
      <Data32 />
      <Data33 />
      <Data34 />
      <Data35 />
      <Data36 />
      <Data37 />
      <Data38 />
      <Data39 />
      <Data40 />
      <Data41 />
      <Data42 />
      <div className="bg-white h-[28.99px] relative shrink-0 w-[64.58px]" data-name="Data">
        <div aria-hidden className="absolute border border-[#b7babc] border-solid inset-0 pointer-events-none" />
      </div>
      <Data43 />
      <Data44 />
      <Data45 />
      <Data46 />
      <Data47 />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Body">
      <Row1 />
      <Row2 />
      <Row3 />
    </div>
  );
}

function Table() {
  return (
    <div className="content-stretch flex flex-col items-start py-[0.4px] relative shrink-0 w-full" data-name="Table">
      <Header />
      <Body />
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[9.9px] items-start left-[16.8px] right-[16.8px] top-[12px]" data-name="Container">
      <List />
      <List1 />
      <Table />
    </div>
  );
}

function Input() {
  return (
    <div className="absolute bg-[#7f7f7f] content-stretch flex h-[20px] items-start justify-center left-[16.8px] overflow-clip py-[2.8px] rounded-[10px] top-[199.96px] w-[170px]" data-name="Input">
      <div className="[word-break:break-word] flex flex-col font-['Verdana:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">Hủy các lệnh đã chọn</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center px-[5.8px] py-[1.8px] relative shrink-0" data-name="Link">
      <div aria-hidden className="absolute border border-[#8229e3] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8229e3] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[11px]">{`<`}</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex flex-col items-end pl-[5px] pr-[3px] relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8229e3] text-[11.5px] text-right whitespace-nowrap">
        <p className="leading-[normal]">Trước</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex flex-col items-end px-[3px] relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#232323] text-[11.5px] text-right whitespace-nowrap">
        <p className="leading-[normal]">| 1 |</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex flex-col items-end pl-[3px] pr-[5px] relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8229e3] text-[11.5px] text-right whitespace-nowrap">
        <p className="leading-[normal]">Tiếp</p>
      </div>
    </div>
  );
}

function Link10() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center px-[5.8px] py-[1.8px] relative shrink-0" data-name="Link">
      <div aria-hidden className="absolute border border-[#8229e3] border-solid inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8229e3] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[11px]">{`>`}</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex items-start px-[2px] relative shrink-0" data-name="Container">
      <Link6 />
      <Link7 />
      <Link8 />
      <Link9 />
      <Link10 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-end pt-[5px] relative shrink-0" data-name="Container">
      <Container13 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute content-stretch flex flex-col items-start pb-[5px] right-[16.8px] top-[193.76px]" data-name="Container">
      <Container12 />
    </div>
  );
}

function Container15() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end overflow-auto relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Verdana:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-right whitespace-nowrap">
          <p className="leading-[normal]">5</p>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-white h-[16.4px] relative shrink-0 w-[30px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip px-[1.6px] py-px relative rounded-[inherit] size-full">
        <Container15 />
      </div>
      <div aria-hidden className="absolute border border-[#767676] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex gap-[5px] items-center left-[767.8px] pl-[5px] top-[193.76px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Verdana:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#545454] text-[12px] whitespace-nowrap">
        <p className="leading-[21.6px]">Số lệnh hiển thị/trang</p>
      </div>
      <Input1 />
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#fef5d4] content-stretch flex flex-col items-end relative shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Verdana:Bold_Italic',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#282828] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">{`Click vào 'Cập nhật trạng thái lệnh' phía trên để hiển thị thông tin trạng thái lệnh hiện tại`}</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#fef5d4] content-stretch flex flex-col items-end relative shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Verdana:Bold_Italic',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#282828] text-[11px] text-right whitespace-nowrap">
        <p className="leading-[normal]">Đơn vị giá: 1000 đồng - Đơn vị khối lượng: 1 cổ phiếu - Đơn vị tiền: đồng</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute h-0 left-[16.8px] right-[16.8px] top-[218.36px]" data-name="Container">
      <div className="content-stretch flex gap-[73.29px] items-start pt-[3px] relative size-full">
        <Background />
        <Background1 />
      </div>
    </div>
  );
}

export default function Tabpanel() {
  return (
    <div className="relative size-full" data-name="Tabpanel">
      <Container />
      <Input />
      <Container11 />
      <Container14 />
      <Container16 />
    </div>
  );
}