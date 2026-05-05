import { SITE } from '@/lib/constants';

export default function Footer() {
  return (
    <div className="border-t border-[#21262d] w-full mt-auto">
      <footer className="border-t border-[#21262d] px-10 py-8 max-w-[1100px] mx-auto flex justify-between items-center text-[12px] text-[#3d4450] max-md:flex-col max-md:gap-2 max-md:text-center max-md:px-5">
        <div>
          designed &amp; built by <span className="text-[#39d353]">sarthak surshetwar</span> · 2026
        </div>
        <div>
          made with <span className="text-[#39d353]">❤</span> &amp; lots of{' '}
          <span className="text-[#39d353]">debugging</span>
        </div>
      </footer>
    </div>
  );
}
