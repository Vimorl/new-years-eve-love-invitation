import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock3, MapPin, Sparkles } from "lucide-react";
import Countdown from "./Countdown";

export default function InvitationCard({ data }) {
  return (
    <motion.div
      className="invite-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
    >
      <div className="invite-border">
        <div className="invite-kicker">
          <Sparkles size={14} /> A NIGHT TO REMEMBER <Sparkles size={14} />
        </div>
        <div className="invite-monogram">♡</div>
        <p className="invite-official">YOU ARE OFFICIALLY INVITED</p>
        <h3>{data.invitationHeadline}</h3>
        <p className="invite-note">{data.invitationMessage}</p>
        <div className="invite-details">
          <div>
            <CalendarDays />
            <span>
              <small>DATE</small>
              {new Date(data.eventDate).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          <div>
            <Clock3 />
            <span>
              <small>TIME</small>
              {data.eventTime}
            </span>
          </div>
          <div>
            <MapPin />
            <span>
              <small>LOCATION</small>
              {data.eventLocation}
            </span>
          </div>
          {data.dressCode && data.dressCode !== "[OPTIONAL]" && (
            <div>
              <Sparkles />
              <span>
                <small>DRESS CODE</small>
                {data.dressCode}
              </span>
            </div>
          )}
        </div>
        <div className="invite-divider">
          <span>✦</span>
        </div>
        <p className="countdown-label">UNTIL WE WELCOME A NEW YEAR</p>
        <Countdown target={data.countdownTarget} />
        <p className="invite-signoff">With love, {data.myName}</p>
      </div>
    </motion.div>
  );
}
