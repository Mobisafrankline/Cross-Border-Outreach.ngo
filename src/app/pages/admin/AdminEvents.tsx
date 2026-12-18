import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Edit, Trash2, Plus, Calendar, Loader2, AlertCircle, Sparkles } from "lucide-react";
import { supabase } from "../../../lib/supabase";

interface EventItem {
  id: string | number;
  title: string;
  status: string;
  created_at: string;
  event_date: string;
  event_location: string;
  event_capacity?: number;
  event_registered?: number;
}

export default function AdminEvents() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("articles")
        .select("id, title, status, created_at, event_date, event_location, event_capacity, event_registered")
        .eq("type", "events")
        .order("event_date", { ascending: false });

      if (error) throw error;
      setEvents(data || []);
    } catch (err: any) {
      console.error("Error fetching events:", err);
      setError("Failed to load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = async (id: string | number) => {
    if (!window.confirm("Are you sure you want to delete this event? This action cannot be undone.")) return;
    try {
      const { error } = await supabase.from("articles").delete().eq("id", id);
      if (error) throw error;
      setEvents((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Error deleting event:", err);
      alert("Failed to delete event.");
    }
  };

  return (
    <div className="flex-1 bg-sky-50 pb-12">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-navy-900 font-playfair">Manage Events</h1>
              <p className="text-slate-500 font-medium mt-1">View, edit, or delete upcoming and past events.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/admin/upcoming-projects"
                className="px-4 py-2 bg-[#032B45] hover:bg-[#053D61] text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Sparkles className="w-4 h-4 text-[#F5B800]" /> 2027 Projects &amp; Funding
              </Link>
              <Link
                to="/admin/events/new"
                className="px-6 py-2 bg-[#F5B800] hover:bg-[#032B45] text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" /> Add Event
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
            <AlertCircle className="w-5 h-5" />
            <p className="font-medium">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-10 h-10 text-[#F5B800] animate-spin" />
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            {events.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="font-bold text-lg font-source-serif">No events found</p>
                <p>Start by adding a new event.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-sky-50 border-b border-slate-200 text-sm uppercase tracking-wider text-slate-500 font-bold">
                      <th className="px-6 py-4">Title</th>
                      <th className="px-6 py-4">Event Date</th>
                      <th className="px-6 py-4">Location</th>
                      <th className="px-6 py-4">Registered / Cap</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {events.map((item) => (
                      <tr key={item.id} className="hover:bg-sky-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-navy-900">{item.title}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                          {item.event_date || "TBD"}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {item.event_location || "TBD"}
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-navy-900">
                          {(item.event_registered ?? 0).toLocaleString()}
                          {item.event_capacity ? ` / ${item.event_capacity.toLocaleString()}` : ""}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                            item.status === 'published' ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Link
                              to={`/admin/content/${item.id}/edit`}
                              className="p-2 text-[#F5B800] hover:bg-sky-50 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
