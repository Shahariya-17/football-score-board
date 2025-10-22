import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./components/Button";

const App = () => {
  const [homeTeam, setHomeTeam] = useState("Home");
  const [awayTeam, setAwayTeam] = useState("Away");
  const [homeGoals, setHomeGoals] = useState(0);
  const [awayGoals, setAwayGoals] = useState(0);
  const [homeFouls, setHomeFouls] = useState(0);
  const [awayFouls, setAwayFouls] = useState(0);
  const [yellowCards, setYellowCards] = useState(0);
  const [redCards, setRedCards] = useState(0);
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [commentary, setCommentary] = useState("");

  // 🕒 Timer logic
  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  // 🗣️ Random commentary generator
  const randomComment = (type) => {
    const comments = {
      goal: [
        "⚽ What a goal! The crowd goes wild!",
        "🔥 Brilliant strike from the forward!",
        "💥 Unbelievable finish! Top corner!",
        "🎯 Perfect placement, keeper had no chance!",
      ],
      foul: [
        "😬 Foul given by the referee.",
        "⚠️ That was a rough tackle!",
        "🗯️ The player protests, but it’s a clear foul!",
      ],
      yellow: [
        "🟨 Yellow card! The referee shows no mercy!",
        "😠 That's a warning — yellow card issued.",
        "🟡 Caution for dangerous play.",
      ],
      red: [
        "🟥 Red card! The player is sent off!",
        "🚨 Straight red! The crowd is stunned!",
        "🔥 That’s reckless — referee shows the red!",
      ],
    };
    const selected = comments[type];
    return selected[Math.floor(Math.random() * selected.length)];
  };

  // 🏆 Match event functions
  const addGoal = (team) => {
    if (team === "home") setHomeGoals((prev) => prev + 1);
    else setAwayGoals((prev) => prev + 1);
    setCommentary(randomComment("goal"));
  };

  const addFoul = (team) => {
    if (team === "home") setHomeFouls((prev) => prev + 1);
    else setAwayFouls((prev) => prev + 1);
    setCommentary(randomComment("foul"));
  };

  const addYellow = () => {
    setYellowCards((prev) => prev + 1);
    setCommentary(randomComment("yellow"));
  };

  const addRed = () => {
    setRedCards((prev) => prev + 1);
    setCommentary(randomComment("red"));
  };

  const toggleTimer = () => setIsRunning((prev) => !prev);
  const resetMatch = () => {
    setHomeGoals(0);
    setAwayGoals(0);
    setHomeFouls(0);
    setAwayFouls(0);
    setYellowCards(0);
    setRedCards(0);
    setTime(0);
    setIsRunning(false);
    setCommentary("🏁 Match reset. Ready to kick off!");
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-emerald-600 via-teal-500 to-cyan-500 text-white p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white text-gray-900 shadow-2xl rounded-3xl p-8 w-full max-w-md text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-extrabold mb-4 text-emerald-600"
        >
          ⚽ Football Scoreboard
        </motion.h1>

        {/* Editable team names */}
        <div className="flex justify-between mb-6">
          <input
            type="text"
            value={homeTeam}
            onChange={(e) => setHomeTeam(e.target.value)}
            className="w-[45%] border-2 border-emerald-400 rounded-xl text-center px-2 py-1 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <input
            type="text"
            value={awayTeam}
            onChange={(e) => setAwayTeam(e.target.value)}
            className="w-[45%] border-2 border-cyan-400 rounded-xl text-center px-2 py-1 font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        {/* Timer */}
        <motion.div
          className="text-2xl font-semibold mb-4"
          animate={{ color: isRunning ? "#16a34a" : "#dc2626" }}
        >
          ⏱️ {formatTime(time)}
        </motion.div>

        {/* Scoreboard */}
        <div className="flex justify-between items-center text-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-blue-600">{homeTeam}</h2>
            <p className="text-4xl font-extrabold">{homeGoals}</p>
            <p className="text-sm text-gray-500">Fouls: {homeFouls}</p>
          </div>
          <p className="text-3xl font-bold text-gray-700">vs</p>
          <div>
            <h2 className="text-xl font-bold text-red-600">{awayTeam}</h2>
            <p className="text-4xl font-extrabold">{awayGoals}</p>
            <p className="text-sm text-gray-500">Fouls: {awayFouls}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-6 mb-4">
          <p className="text-yellow-500 font-semibold">🟨 {yellowCards}</p>
          <p className="text-red-600 font-semibold">🟥 {redCards}</p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <Button
            label={`${homeTeam} Goal`}
            icon="🏠"
            onClick={() => addGoal("home")}
            color="bg-green-500 hover:bg-green-600"
          />
          <Button
            label={`${awayTeam} Goal`}
            icon="🚀"
            onClick={() => addGoal("away")}
            color="bg-blue-500 hover:bg-blue-600"
          />
          <Button
            label={`${homeTeam} Foul`}
            icon="🛑"
            onClick={() => addFoul("home")}
            color="bg-yellow-400 hover:bg-yellow-500"
          />
          <Button
            label={`${awayTeam} Foul`}
            icon="⚠️"
            onClick={() => addFoul("away")}
            color="bg-orange-400 hover:bg-orange-500"
          />
          <Button
            label="Yellow Card"
            icon="🟨"
            onClick={addYellow}
            color="bg-amber-500 hover:bg-amber-600"
          />
          <Button
            label="Red Card"
            icon="🟥"
            onClick={addRed}
            color="bg-red-600 hover:bg-red-700"
          />
          <Button
            label={isRunning ? "Pause" : "Start"}
            icon="⏱️"
            onClick={toggleTimer}
            color="bg-purple-500 hover:bg-purple-600"
          />
          <Button
            label="Reset"
            icon="🔁"
            onClick={resetMatch}
            color="bg-gray-700 hover:bg-gray-800"
          />
        </div>

        {/* Animated commentary */}
        <div className="h-12 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={commentary}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-lg font-medium text-gray-800 italic"
            >
              {commentary || "🏁 Match starting soon..."}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default App;
