export default function TicketCard({ticket}){
  return (
    <div className="bg-white p-4 rounded shadow flex justify-between items-center">
      <div>
        <div className="font-semibold">#{ticket.id} - {ticket.vehicle}</div>
        <div className="text-sm text-gray-500">Zone: {ticket.zone}</div>
        <div className="text-sm">Status: {ticket.status}</div>
      </div>
      <div className="text-sm text-right">
        <div>{new Date(ticket.checkin || Date.now()).toLocaleString()}</div>
      </div>
    </div>
  )
}
