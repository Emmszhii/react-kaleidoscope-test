import Layout from "../Layout";
import { DonutChart, QUESTIONS, StatCard, STATS, TrendIcon } from "./functions";

const Dashboard = () => {
  return (
    <>
      <Layout menu="dashboard">
        <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
          <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-7xl mx-auto w-full">
            {/* ── Stat Cards ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {STATS.map((stat) => (
                <StatCard key={stat.id} {...stat} />
              ))}
            </div>

            {/* ── Bottom row ── */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">
              {/* Most Searched Questions */}
              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100">
                  <h2 className="text-sm font-bold text-dark-800">
                    Most Searched Questions
                  </h2>
                  <p className="text-xs text-dark-400 mt-0.5">
                    Top queries submitted by students
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-50">
                        <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-dark-400">
                          Question
                        </th>
                        <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-dark-400">
                          Hits
                        </th>
                        <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-dark-400">
                          Trend
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {QUESTIONS.map((row, i) => (
                        <tr
                          key={i}
                          className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors duration-100"
                        >
                          <td className="px-5 py-3.5 text-sm text-dark-700 font-medium">
                            {row.question}
                          </td>
                          <td className="px-5 py-3.5 text-sm text-dark-500 font-semibold tabular-nums">
                            {row.hits}
                          </td>
                          <td className="px-5 py-3.5">
                            <TrendIcon trend={row.trend} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Satisfaction Rate */}
              <div className="bg-white border border-slate-100 rounded-2xl p-5 flex flex-col">
                <div className="mb-4">
                  <h2 className="text-sm font-bold text-dark-800">
                    Satisfaction Rate
                  </h2>
                  <p className="text-xs text-dark-400 mt-0.5">
                    Overall user feedback score
                  </p>
                </div>

                <div className="flex-1 flex items-center justify-center py-2">
                  <DonutChart percentage={88} />
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-dark-400">
                      Positive
                    </p>
                    <p className="text-lg font-bold text-dark-800 mt-0.5">
                      10.8k
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-dark-400">
                      Negative
                    </p>
                    <p className="text-lg font-bold text-dark-800 mt-0.5">
                      1.2k
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Dashboard;
