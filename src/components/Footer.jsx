function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-effect border-t border-white/20 mt-12">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <i className="fas fa-copyright"></i>
            <span>{currentYear} BytraShotScore. Tất cả quyền được bảo lưu.</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <i className="fas fa-code"></i>
            <span>Phát triển bởi</span>
            <span className="text-blue-400 font-semibold">Bytra</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
