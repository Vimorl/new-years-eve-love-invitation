import React from "react";
import InvitationCard from "../components/InvitationCard";
export default function InvitationSection({ data }) {
  return (
    <section className="scene invitation-scene section-pad">
      <div className="section-kicker">SAVE THE LAST NIGHT OF THE YEAR</div>
      <h2 className="section-title">
        One more night, <em>together.</em>
      </h2>
      <InvitationCard data={data} />
    </section>
  );
}
