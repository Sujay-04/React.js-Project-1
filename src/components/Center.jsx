import { useState, useEffect } from 'react';

function Center() {
  const [podiums, setPodiums] = useState(0);
  const [championships, setChampionships] = useState(0);

  useEffect(() => {
    let count1 = 0;
    const timer1 = setInterval(() => {
      count1 += 2;
      if (count1 >= 200) {
        setPodiums(200);
        clearInterval(timer1);
      } else {
        setPodiums(count1);
      }
    }, 15);

    let count2 = 0;
    const timer2 = setInterval(() => {
      count2 += 1;
      if (count2 >= 7) {
        setChampionships(7);
        clearInterval(timer2);
      } else {
        setChampionships(count2);
      }
    }, 150);

    return () => {
      clearInterval(timer1);
      clearInterval(timer2);
    };
  }, []);

  return (
    <main>
      <div className="completed">
        <div className="pro">
          <h3>+{podiums}</h3>
          <h5>Podiums</h5>
        </div>
        <div className="Startup">
          <h3>+{championships}</h3>
          <h5>World Championships</h5>
        </div>
      </div>
      
      <div className="Hello">
        <h1>Sir Lewis Hamilton</h1>
        <h4>- It's Hammer Time</h4>
      </div>
      <div className="scroll">
        <a href="#">Scroll Down <i className="ri-arrow-down-line"></i></a>
      </div>
    </main>
  );
}

export default Center;