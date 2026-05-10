const SectionTitle = ({
    title,
    subtitle,
  }) => {
    return (
      <div>
  
        <p className="text-lime-300 font-medium">
          {subtitle}
        </p>
  
        <h2 className="text-4xl md:text-5xl font-bold mt-2">
          {title}
        </h2>
  
      </div>
    );
  };
  
  export default SectionTitle;