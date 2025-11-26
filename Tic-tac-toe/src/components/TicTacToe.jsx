
   useEffect(() => {
  console.log("Effect running");

  return () => {
    console.log("Cleanup running");
  };
}, [count]);

