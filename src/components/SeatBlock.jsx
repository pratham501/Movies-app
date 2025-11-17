import React from "react";
import Seat from "./Seat";
import Button from "./Button";
import { useState } from "react";
const SeatBlock = () => {
  const columns = [1, 2, 3, 4, 5, 6, 7, 8];
  const rows = ["A", "B", "C", "D", "E"];

  const intialSeatMatrix = rows.map(() => columns.map(() => 0));
  const [seatMatrix, setSeatMatrix] = useState(intialSeatMatrix);

  const handleClick = (rowidx, colidx) => {
    setSeatMatrix((prevMatrix) => {
      const newMatrix = prevMatrix.map((row) => [...row]);

      if (newMatrix[rowidx][colidx] == 0) {
        newMatrix[rowidx][colidx] = 2;
      } else if (newMatrix[rowidx][colidx] == 2) {
        newMatrix[rowidx][colidx] = 0;
      }

      return newMatrix;
    });
  };

  const bookSeats = () => {
    setSeatMatrix((prevMatrix) => {
      const newMatrix = prevMatrix.map((row) =>
        row.map((seat) => (seat == 2 ? 1 : seat))
      );
      return newMatrix;
    });
  };

  const renderSeats = (row, rowidx) => {
    return columns.map((col, colidx) => {
      const statusCode = seatMatrix[rowidx][colidx];
      const status =
        statusCode == 0 ? "available" : statusCode == 1 ? "booked" : "selected";
      return (
        <Seat
          name={`${row}${col}`}
          onClick={() => handleClick(rowidx, colidx)}
          status={status}
        />
      );
    });
  };

  return (
    <>
      <div className="flex flex-col gap-3">
        {rows.map((row, rowidx) => (
          <div key={row} className="flex gap-3">
            {renderSeats(row, rowidx)}
          </div>
        ))}
      </div>
      <div className="flex gap-6">
        <div className="flex gap-4">
          <div className="w-5 h-5 sm:w-8 sm:h-7 border p-1 bg-gray-500"></div>
          <p>Booked</p>
        </div>
        <div className="flex gap-4">
          <div className="w-5 h-5 sm:w-8 sm:h-7 border p-1 bg-green-500"></div>
          <p>Selected</p>
        </div>
        <div className="flex gap-4">
          <div className="w-5 h-5 sm:w-8 sm:h-7 border p-1 bg-white"></div>
          <p>Vacant</p>
        </div>
      </div>
      <Button name="Book" onClick={bookSeats} />
    </>
  );
};

export default SeatBlock;
