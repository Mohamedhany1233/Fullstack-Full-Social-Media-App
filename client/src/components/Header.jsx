const Header = ({ title, subtitle }) => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{title}</h1>
        <p className="text-slate-600">{subtitle}</p>
      </div>
    </div>
  );
};

export default Header;
