import React from "react";
import { LuArrowRight } from "react-icons/lu";
import moment from "moment";
import TranscationInfoCard from "../Cards/TranscationInfoCard";

const RecentTranscations = ({ transcations, onSeeMore }) => {
  console.log("Transactions data:", transcations);
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Recent Transcations</h5>

        <button className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {transcations?.slice(0, 5)?.map((item) => (
          <TranscationInfoCard
            key={item._id}
            title={item.type == "expense" ? item.category : item.source}
            icon={item.icon}
            date={moment(item.date).format("Do MMM YYYY")}
            amount={item.amount}
            type={item.type}
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  );
};

export default RecentTranscations;
