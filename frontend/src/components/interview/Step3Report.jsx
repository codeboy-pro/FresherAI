import React, { useRef } from 'react'
import { motion } from "framer-motion";
import { FiArrowLeft, FiAward, FiCheck, FiTarget, FiTrendingUp, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import DownloadBtn from "../resume/DownloadBtn"
const Step3Report = ({report,user,setUser}) => {
  const navigate=useNavigate();
const reportRef=useRef(null);

  return (
    <div>
      <motion.div className="">
        <div>
          <div>
            <div
              onClick={() => navigate("/dashboard")}
              className="cursor-pointer"
            >
              <FiArrowLeft />
              <span>Back</span>
            </div>

            <h1> Interview Report</h1>
            <p>AI Generated Performance Analysis</p>
            <DownloadBtn docRef={reportRef} user={user} setUser={setUser} />
          </div>

          <div>
            <FiAward />
            <span className="">Completed</span>
          </div>
        </div>

        <div ref={reportRef}>
          <div>
            <div>
              <div>
                <FiTarget />
              </div>
              <p> Overall Score</p>
              <h2>
                {report.overallScore}
                <span>/100</span>
              </h2>
            </div>

            <div>
              <div>
                <FiTrendingUp />
              </div>
              <p>Questions</p>
              <h2>{report.questions.length}</h2>
            </div>

            <div>
              <div>
                <FiAward />
              </div>
              <p>Status</p>
              <h2>Completed</h2>
            </div>
          </div>

          <div>
            <h3>Interview Summary</h3>
            <p>{report.summary}</p>
          </div>

          <div>
            <div>
              <div>
                <div>
                  <FiTrendingUp />
                </div>
                <h2>Strengths</h2>
              </div>

              <div>
                {report.strengths.length > 0 ? (
                  report.strengths.map((s) => (
                    <div key={s}>
                      <div>
                        <FiCheck />
                      </div>
                      <p>{s}</p>
                    </div>
                  ))
                ) : (
                  <p>No Strengths available.</p>
                )}
              </div>
            </div>

            <div>
              <div>
                <div>
                  <FiX />
                </div>
                <h2>Areas to Improve</h2>
              </div>

              <div>
                {report.weaknesses.length > 0 ? (
                  report.weaknesses.map((s) => (
                    <div key={s}>
                      <div>!</div>
                      <p>{s}</p>
                    </div>
                  ))
                ) : (
                  <p>No weaknesses found.</p>
                )}
              </div>
            </div>

            <div></div>
          </div>

          <div>
            <h3>Recommandations</h3>
            <div>
              {report.recommendations.length > 0 ? (
                report.recommendations.map((r, i) => (
                  <div key={i}>
                    <div>{i + 1}</div>
                    <p>{r}</p>
                  </div>
                ))
              ) : (
                <p>No recommandatiopns available.</p>
              )}
            </div>
          </div>

          <div>
            <h3>Question Wise Analysis</h3>

            <div>
              {report.questions?.map((item, index) => (
                <div>
                  <div>
                    <span>Question {index + 1}</span>
                    <h4>{item.question}</h4>
                  </div>
                  <div>
                    <p>Your Answer</p>
                    <p>{item.userAnswer || "No answer submitted."}</p>
                  </div>

                  <div>
                    <div>
                      <p>Score</p>
                      <h5>{item.feedback?.score ?? 0}</h5>
                    </div>
                  </div>

                  <div>
                    <div>
                      <p>Clarity</p>
                      <h5>{item.feedback?.clarity ?? 0}</h5>
                    </div>
                  </div>

                  <div>
                    <div>
                      <p>Relevance</p>
                      <h5>{item.feedback?.relevance ?? 0}</h5>
                    </div>
                  </div>
                  <div>
                    <div>
                      <p>Communication</p>
                      <h5>{item.feedback?.communication ?? 0}</h5>
                    </div>
                  </div>


                  <div>
                    <p>AI Feedback</p>
                    <p>{item.feedback?.feedback || "No feedback available."}</p>
                  </div>


                  {item.feedback?.improvements?.length>0  &&
                  (
                    <div>
                      <h5>
                        Suggested Improvements
                      </h5>
                      <div>
                        {item.feedback?.improvements?.map((item,i)=>(

                          <div key={i}>
                            <p>{item}
                              
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                  }
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Step3Report