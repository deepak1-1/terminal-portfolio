import { useState, useRef, useEffect, useCallback } from "react";
import { Paper, InputBase, Grid } from "@mui/material";

import Prompt from "./Prompt";
import HistoryItem from "./HistoryItem";
import commands from "../utils/commands";

const INITIAL_HISTORY_STATE = [
  { type: "output", content: "Welcome to portfolio!", typed: true },
  {
    type: "output",
    content: "Type `help` to see the list of available commands.",
    typed: true,
  },
];

const Terminal = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState(INITIAL_HISTORY_STATE);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [currentlyTypingIndex, setCurrentlyTypingIndex] = useState(-1);

  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  const handleLineTypingComplete = useCallback(() => {
    setHistory((prevHistory) => {
      const newHistory = [...prevHistory];
      if (currentlyTypingIndex !== -1 && newHistory[currentlyTypingIndex]) {
        newHistory[currentlyTypingIndex].typed = true;
      }

      let nextIndex = currentlyTypingIndex + 1;
      while (nextIndex < newHistory.length) {
        if (
          newHistory[nextIndex] &&
          newHistory[nextIndex].type === "output" &&
          !newHistory[nextIndex].typed
        ) {
          setCurrentlyTypingIndex(nextIndex);
          return newHistory;
        }
        nextIndex++;
      }
      setCurrentlyTypingIndex(-1);
      return newHistory;
    });
  }, [currentlyTypingIndex]);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter") {
      const command = input.trim().toLowerCase();
      setInput("");
      if (currentlyTypingIndex !== -1) {
        return;
      }

      if (command) {
        setCommandHistory((prev) => [...prev, command]);
        setHistoryIndex(-1);
      }

      let newHistory = [
        ...history,
        { type: "input", content: command, typed: true },
      ];

      let newOutputLines = [];
      if (command === "clear") {
        setHistory(INITIAL_HISTORY_STATE);
        setCurrentlyTypingIndex(-1);
        return;
      }
      if (command === "") {
        setHistory(newHistory);
        return;
      }
      if (commands[command]) {
        newOutputLines = commands[command].execute();
      } else {
        newOutputLines = [
          { type: "output", content: `bash: command not found: ${command}` },
          {
            type: "output",
            content: `Type 'help' to see the list of available commands.`,
          },
        ];
      }
      const startIndex = newHistory.length;
      newOutputLines.forEach((line, i) => {
        newHistory.push({ ...line, typed: false });
      });
      setHistory(newHistory);
      setCurrentlyTypingIndex(startIndex);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  useEffect(() => {
    if (currentlyTypingIndex !== -1) {
      setTimeout(() => {
        terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } else {
      setTimeout(() => {
        terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [history, currentlyTypingIndex]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <Paper
      elevation={12}
      sx={{
        height: "100%",
        overflow: "auto",
        p: 3,
        backgroundColor: "background.paper",
        border: "1px solid #444",
        width: "100%",
      }}
      onClick={() => inputRef.current?.focus()}
    >
      {history.map((history, index) => (
        <HistoryItem
          index={index}
          key={index}
          history={history}
          currentlyTypingIndex={currentlyTypingIndex}
          handleLineTypingComplete={handleLineTypingComplete}
        />
      ))}

      {currentlyTypingIndex === -1 && (
        <Grid container alignItems="center" gap={1} flexWrap="nowrap">
          <Prompt path="~" />
          <InputBase
            inputRef={inputRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleInputKeyDown}
            fullWidth
            autoFocus
            disabled={currentlyTypingIndex !== -1}
            sx={{
              fontFamily: "typography.fontFamily",
              color: "text.primary",
            }}
          />
        </Grid>
      )}
      <div ref={terminalEndRef} />
    </Paper>
  );
};

export default Terminal;
