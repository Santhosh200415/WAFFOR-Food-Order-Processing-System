function SearchBar() {
  return (
    <div
      style={{
        display:"flex",
        justifyContent:"center",
        marginTop:"30px"
      }}
    >
      <input
        type="text"
        placeholder="Search food..."
        style={{
          width:"400px",
          padding:"15px",
          borderRadius:"10px",
          border:"1px solid lightgray",
          fontSize:"18px"
        }}
      />
    </div>
  );
}

export default SearchBar;