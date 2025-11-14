import React, { useState, useEffect } from "react";
import { AttachmentIcon, LoadingSpinner, CloseIcon } from "./ChatIcons";
import emptyWallet from "../assets/empty-wallet.svg";
import chatLogo from "../assets/icons/chatlogo.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const HealthChart = React.memo(({ data }) => {
  console.log('HealthChart received data:', data);
  
  // Add validation for data structure
  if (!data || typeof data !== 'object') {
    console.error('Invalid chart data:', data);
    return <div>Invalid chart data</div>;
  }

  // Validate required properties
  const requiredProps = ['labels', 'values', 'references', 'inRange'];
  const missingProps = requiredProps.filter(prop => !data[prop]);
  
  if (missingProps.length > 0) {
    console.error('Missing required chart data properties:', missingProps);
    return <div>Incomplete chart data</div>;
  }

  // Validate array lengths
  const arrayLengths = requiredProps.map(prop => data[prop].length);
  if (!arrayLengths.every(length => length === arrayLengths[0])) {
    console.error('Inconsistent array lengths in chart data:', arrayLengths);
    return <div>Inconsistent chart data</div>;
  }
  
  // Process data for better visualization
  const processedData = processChartData(data);
  console.log('HealthChart processed data:', processedData);
  
  // If no data, show a message
  if (!processedData.labels.length) {
    return <div>No chart data available</div>;
  }
  
  return (
    <Bar
      key={JSON.stringify(processedData)} // Add key to force re-render only when data changes
      data={{
        labels: processedData.labels,
        datasets: [
          {
            label: "Value",
            data: processedData.values,
            backgroundColor: processedData.inRange.map(inRange => 
              inRange ? "#4ade80" : "#f87171"
            ),
            borderRadius: 5,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.5,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(context) {
                const index = context.dataIndex;
                const value = processedData.originalValues[index];
                const referenceRange = processedData.references[index];
                const inRange = processedData.inRange[index];
                
                const lines = [
                  `Value: ${value}${getUnit(processedData.labels[index])}`,
                  referenceRange ? `Reference Range: ${referenceRange}` : 'No reference range',
                  inRange ? "Status: Normal" : "Status: Out of Range"
                ];
                
                return lines;
              }
            }
          }
        },
        scales: {
          y: { 
            beginAtZero: true,
            ticks: {
              maxTicksLimit: 6,
              callback: function(value, index, values) {
                if (value >= 1000) {
                  return value / 1000 + 'k';
                }
                return value;
              }
            },
            grid: {
              color: 'rgba(0, 0, 0, 0.1)'
            }
          },
          x: {
            ticks: {
              maxRotation: 45,
              minRotation: 45,
              font: {
                size: 10
              }
            },
            grid: {
              display: false
            }
          }
        },
      }}
    />
  );
});

// Helper function to get test name from LOINC code
const getTestName = (loincCode) => {
  const testNames = {
    '718': 'Hemoglobin',
    '789': 'Creatinine',
    '4544': 'Hematocrit',
    '2339': 'Fasting Glucose',
    '6690': 'White Blood Cells',
    '787': 'Red Blood Cells',
    '785': 'Platelets',
    '2345': 'Blood Urea Nitrogen',
    '2346': 'Sodium',
    '2347': 'Potassium',
    '2348': 'Chloride',
    '2349': 'Carbon Dioxide',
    '2350': 'Calcium',
    '2351': 'Total Protein',
    '2352': 'Albumin',
    '2353': 'Total Bilirubin',
    '2354': 'Alkaline Phosphatase',
    '2355': 'AST',
    '2356': 'ALT',
    '2357': 'Total Cholesterol',
    '2358': 'HDL Cholesterol',
    '2359': 'LDL Cholesterol',
    '2360': 'Triglycerides',
    '2361': 'TSH',
    '2362': 'T4',
    '2363': 'T3',
    '2364': 'Vitamin D',
    '2365': 'Vitamin B12',
    '2366': 'Folate',
    '2367': 'Iron',
    '2368': 'TIBC',
    '2369': 'Ferritin',
    '2370': 'Transferrin',
    '2371': 'CRP',
    '2372': 'ESR',
    '2373': 'Rheumatoid Factor',
    '2374': 'ANA',
    '2375': 'Anti-CCP',
    '2376': 'Hepatitis B Surface Antigen',
    '2377': 'Hepatitis C Antibody',
    '2378': 'HIV Antibody',
    '2379': 'Syphilis RPR',
    '2380': 'PSA',
    '2381': 'CA 125',
    '2382': 'CA 19-9',
    '2383': 'CEA',
    '2384': 'AFP',
    '2385': 'CA 15-3',
    '2386': 'CA 27-29',
    '2387': 'CA 72-4',
    '2388': 'NSE',
    '2389': 'ProGRP',
    '2390': 'SCC',
    '2391': 'CYFRA 21-1',
    '2392': 'HE4',
    '2393': 'ROMA',
    '2394': 'OVA1',
    '2395': 'CA 19-9',
    '2396': 'CA 125',
    '2397': 'CA 15-3',
    '2398': 'CA 27-29',
    '2399': 'CA 72-4',
    '2400': 'NSE',
    '2401': 'ProGRP',
    '2402': 'SCC',
    '2403': 'CYFRA 21-1',
    '2404': 'HE4',
    '2405': 'ROMA',
    '2406': 'OVA1',
    '2407': 'CA 19-9',
    '2408': 'CA 125',
    '2409': 'CA 15-3',
    '2410': 'CA 27-29',
    '2411': 'CA 72-4',
    '2412': 'NSE',
    '2413': 'ProGRP',
    '2414': 'SCC',
    '2415': 'CYFRA 21-1',
    '2416': 'HE4',
    '2417': 'ROMA',
    '2418': 'OVA1',
    '2419': 'CA 19-9',
    '2420': 'CA 125',
    '2421': 'CA 15-3',
    '2422': 'CA 27-29',
    '2423': 'CA 72-4',
    '2424': 'NSE',
    '2425': 'ProGRP',
    '2426': 'SCC',
    '2427': 'CYFRA 21-1',
    '2428': 'HE4',
    '2429': 'ROMA',
    '2430': 'OVA1',
    '2431': 'CA 19-9',
    '2432': 'CA 125',
    '2433': 'CA 15-3',
    '2434': 'CA 27-29',
    '2435': 'CA 72-4',
    '2436': 'NSE',
    '2437': 'ProGRP',
    '2438': 'SCC',
    '2439': 'CYFRA 21-1',
    '2440': 'HE4',
    '2441': 'ROMA',
    '2442': 'OVA1',
    '2443': 'CA 19-9',
    '2444': 'CA 125',
    '2445': 'CA 15-3',
    '2446': 'CA 27-29',
    '2447': 'CA 72-4',
    '2448': 'NSE',
    '2449': 'ProGRP',
    '2450': 'SCC',
    '2451': 'CYFRA 21-1',
    '2452': 'HE4',
    '2453': 'ROMA',
    '2454': 'OVA1',
    '2455': 'CA 19-9',
    '2456': 'CA 125',
    '2457': 'CA 15-3',
    '2458': 'CA 27-29',
    '2459': 'CA 72-4',
    '2460': 'NSE',
    '2461': 'ProGRP',
    '2462': 'SCC',
    '2463': 'CYFRA 21-1',
    '2464': 'HE4',
    '2465': 'ROMA',
    '2466': 'OVA1',
    '2467': 'CA 19-9',
    '2468': 'CA 125',
    '2469': 'CA 15-3',
    '2470': 'CA 27-29',
    '2471': 'CA 72-4',
    '2472': 'NSE',
    '2473': 'ProGRP',
    '2474': 'SCC',
    '2475': 'CYFRA 21-1',
    '2476': 'HE4',
    '2477': 'ROMA',
    '2478': 'OVA1',
    '2479': 'CA 19-9',
    '2480': 'CA 125',
    '2481': 'CA 15-3',
    '2482': 'CA 27-29',
    '2483': 'CA 72-4',
    '2484': 'NSE',
    '2485': 'ProGRP',
    '2486': 'SCC',
    '2487': 'CYFRA 21-1',
    '2488': 'HE4',
    '2489': 'ROMA',
    '2490': 'OVA1',
    '2491': 'CA 19-9',
    '2492': 'CA 125',
    '2493': 'CA 15-3',
    '2494': 'CA 27-29',
    '2495': 'CA 72-4',
    '2496': 'NSE',
    '2497': 'ProGRP',
    '2498': 'SCC',
    '2499': 'CYFRA 21-1',
    '2500': 'HE4'
  };
  return testNames[loincCode] || `Test ${loincCode}`;
};

// Helper function to get test name from index
const getTestNameFromIndex = (index) => {
  const commonTests = [
    'Blood Pressure',
    'Heart Rate',
    'Temperature',
    'Respiratory Rate',
    'Oxygen Saturation',
    'Blood Glucose',
    'Hemoglobin',
    'White Blood Cells',
    'Platelets',
    'Sodium',
    'Potassium',
    'Chloride',
    'Carbon Dioxide',
    'Calcium',
    'Total Protein',
    'Albumin',
    'Total Bilirubin',
    'Alkaline Phosphatase',
    'AST',
    'ALT',
    'Total Cholesterol',
    'HDL Cholesterol',
    'LDL Cholesterol',
    'Triglycerides',
    'TSH',
    'T4',
    'T3',
    'Vitamin D',
    'Vitamin B12',
    'Folate',
    'Iron',
    'TIBC',
    'Ferritin',
    'Transferrin',
    'CRP',
    'ESR',
    'Rheumatoid Factor',
    'ANA',
    'Anti-CCP',
    'Hepatitis B Surface Antigen',
    'Hepatitis C Antibody',
    'HIV Antibody',
    'Syphilis RPR',
    'PSA',
    'CA 125',
    'CA 19-9',
    'CEA',
    'AFP',
    'CA 15-3',
    'CA 27-29'
  ];
  return commonTests[index] || `Test ${index}`;
};

// Helper function to process chart data for better visualization
const processChartData = (data) => {
  console.log('Processing chart data:', data);
  
  // If no data, return empty data
  if (!data || !data.labels || !data.values) {
    console.log('No valid chart data found');
    return {
      labels: [],
      values: [],
      references: [],
      inRange: [],
      originalValues: []
    };
  }
  
  // Clone the data
  const processedData = {
    labels: [...data.labels],
    values: [...data.values],
    references: [...data.references],
    inRange: [],  // We'll calculate this
    originalValues: [...data.values] // Keep original values for tooltips
  };

  console.log('Initial processed data:', processedData);

  // Calculate inRange and clean labels
  processedData.inRange = processedData.labels.map(label => {
    return !label.toLowerCase().includes('abnormal values');
  });

  // Clean up labels to show actual test names
  processedData.labels = processedData.labels.map((label, index) => {
    // First try to extract LOINC code
    const loincMatch = label.match(/\d+/);
    if (loincMatch) {
      const loincCode = loincMatch[0];
      const testName = getTestName(loincCode);
      if (testName !== `Test ${loincCode}`) {
        return testName;
      }
    }
    
    // If no LOINC code or no match, try to get name from index
    if (label.includes('test results') || label.includes('vital signs')) {
      const indexMatch = label.match(/\d+/);
      if (indexMatch) {
        return getTestNameFromIndex(parseInt(indexMatch[0]));
      }
    }
    
    // If all else fails, return a cleaned up version of the label
    return label
      .replace('analysis test results', '')
      .replace('analysis vital signs', '')
      .replace(/\d+/g, '')
      .trim();
  });

  console.log('After label processing:', processedData);

  // Remove duplicates while preserving the order
  const seen = new Set();
  const validIndexes = processedData.labels
    .map((label, index) => {
      if (!label || seen.has(label)) {
        return -1;
      }
      seen.add(label);
      return index;
    })
    .filter(index => index !== -1);

  // Update arrays with deduplicated items
  processedData.labels = validIndexes.map(i => processedData.labels[i]);
  processedData.values = validIndexes.map(i => processedData.values[i]);
  processedData.references = validIndexes.map(i => processedData.references[i]);
  processedData.inRange = validIndexes.map(i => processedData.inRange[i]);
  processedData.originalValues = validIndexes.map(i => processedData.originalValues[i]);

  console.log('After deduplication:', processedData);

  // If there are more than 6 items, prioritize abnormal values
  const MAX_ITEMS = 6;
  if (processedData.labels.length > MAX_ITEMS) {
    const indexes = Array.from({ length: processedData.labels.length }, (_, i) => i);
    
    indexes.sort((a, b) => {
      if (processedData.inRange[a] !== processedData.inRange[b]) {
        return processedData.inRange[a] ? 1 : -1; // False (out of range) comes first
      }
      return processedData.values[b] - processedData.values[a];
    });
    
    const selectedIndexes = indexes.slice(0, MAX_ITEMS);
    selectedIndexes.sort((a, b) => a - b);
    
    processedData.labels = selectedIndexes.map(i => processedData.labels[i]);
    processedData.values = selectedIndexes.map(i => processedData.values[i]);
    processedData.references = selectedIndexes.map(i => processedData.references[i]);
    processedData.inRange = selectedIndexes.map(i => processedData.inRange[i]);
    processedData.originalValues = selectedIndexes.map(i => processedData.originalValues[i]);
  }
  
  console.log('Final processed data:', processedData);
  return processedData;
};

// Helper function to get units for common medical measurements
const getUnit = (label) => {
  const lowerLabel = label.toLowerCase();
  if (lowerLabel.includes('glucose')) return ' mg/dL';
  if (lowerLabel.includes('cholesterol')) return ' mg/dL';
  if (lowerLabel.includes('pressure')) return ' mmHg';
  if (lowerLabel.includes('temperature')) return ' °F';
  if (lowerLabel.includes('weight')) return ' lbs';
  if (lowerLabel.includes('height')) return ' cm';
  return '';
};

// Card components for suggestions
export const SuggestionCards = ({ cards, handleCardClick }) => {
  const { theme } = useTheme();
  
  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`w-full max-w-[140px] md:max-w-[203px] h-[100px] md:h-[150px] rounded-[10px] md:rounded-[14px] border flex flex-col justify-center mx-auto p-1.5 md:p-3 transition-all focus:outline-none focus:ring-2 focus:ring-[#00B9ED] focus:ring-opacity-50 ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 hover:bg-gray-800' 
                : 'bg-white border-gray-200 hover:shadow-md active:bg-gray-50'
            }`}
            onClick={() => handleCardClick(card.title)}
            style={{ cursor: "pointer" }}
          >
            <div className="mb-1 md:mb-4">
              <img
                src={card.icon}
                alt={card.title}
                className="w-[18px] h-[24px] md:w-[24.56px] md:h-[34px]"
              />
            </div>
            <p className={`font-['Roboto',sans-serif] font-normal text-[10px] md:text-[14px] leading-[16px] md:leading-[24px] tracking-[0.02em] ${
              theme === 'dark' ? 'text-gray-200' : 'text-[#616161]'
            }`}>
              {card.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Welcome section
export const WelcomeSection = () => {
  const { theme } = useTheme();
  
  return (
    <div className="text-center mb-1 flex-col items-center gap-1">
      <h4 className={`font-['Roboto',sans-serif] font-normal text-[18px] leading-[30px] ${
        theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
      }`}>
        Welcome to Wellness Core AI
      </h4>
      <h3
        className={`font-['Roboto',sans-serif] font-medium text-[15px] leading-[30px] ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        } md:text-[20px] lg:text-[26px]`}
        style={{ fontWeight: "500" }}
      >
        Chat with your Personal Health Assistant about your medical records.
      </h3>
      <p className={`font-['Roboto',sans-serif] font-normal text-[14px] leading-[24px] tracking-[0.02em] ${
        theme === 'dark' ? 'text-gray-400' : 'text-[#989898]'
      } max-w-2xl mx-auto`}>
        Your trusted AI companion for understanding and navigating personal health
        information with confidentiality and care.
      </p>
    </div>
  );
};

// Add this new component near the other modal components
export const HealthJourneyModal = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
      onClick={onClose} // Close when clicking the overlay
    >
      <div 
        className={`${
          theme === 'dark' ? 'bg-gray-800' : 'bg-white'
        } w-[90%] md:w-[60%] lg:w-2/5 px-4 md:px-10 py-8 md:py-16 rounded-2xl text-center shadow-lg`}
        onClick={e => e.stopPropagation()} // Prevent closing when clicking the modal content
      >
        <h4 className={`text-lg md:text-xl font-semibold ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        } mb-4`}>
          Track Your Health Journey
        </h4>
        <p className={`text-sm ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        } leading-relaxed px-2 md:px-0 mb-6`}>
          {/* Monitor your health metrics, track progress, and get personalized insights to improve your well-being. */}
        </p>
        
        <button
          onClick={onClose}
          style={{borderRadius: "100px"}}
          className="bg-[#00B9ED] hover:bg-[#00a0d3] text-white px-6 py-2 rounded-full font-medium transition-all"
        >
          Coming Soon
        </button>
      </div>
    </div>
  );
};

// Modify the ChatHeader component to include modal state and functionality
export const ChatHeader = ({
  trackMyHealthIcon,
  menuRef,
  menuItems,
  showMenu,
  setShowMenu,
  isLoading,
  isLoadingHistory,
  isSending,
  isUploading,
  refreshIcon,
  historyIcon,
  downloadIcon,
  deleteIcon,
  dotsIcon,
  loadChatHistory,
  refreshCredits,
  isLoggedIn,
  handleClearHistory,
  hasMessages,
}) => {
  const [showHealthModal, setShowHealthModal] = useState(false);

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center mb-2">
        {/* Track Health Journey Section */}
        <div className="flex-1 flex justify-center md:justify-start mb-2 md:mb-0">
        <button onClick={() => setShowHealthModal(true)} style={{borderRadius: "100px"}} className="inline-flex items-center py-2 px-3 min-[375px]:px-4 bg-white rounded-full border border-gray-200 text-xs min-[375px]:text-sm">
            <img
              src={trackMyHealthIcon}
              alt="Track Health"
              className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5 mr-1.5 min-[375px]:mr-2"
            />
            <span className="text-gray-700 whitespace-nowrap">Track My Health Journey</span>
         
         </button>
        </div>

        {/* Menu Section */}
        <div className="flex items-center justify-center md:justify-end space-x-2">
          <div className="md:hidden flex space-x-2">
            <button
              className="p-1.5 min-[375px]:p-2 text-gray-500 hover:bg-gray-100 rounded-full"
              onClick={isLoggedIn ? loadChatHistory : refreshCredits}
              disabled={isLoading || isLoadingHistory || isSending || isUploading}
            >
              <img src={refreshIcon} alt="Refresh" className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5" />
            </button>
            <button
              className="p-1.5 min-[375px]:p-2 text-gray-500 hover:bg-gray-100 rounded-full"
              onClick={loadChatHistory}
              disabled={isLoading || isLoadingHistory || isSending || isUploading}
            >
              <img src={historyIcon} alt="History" className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5" />
            </button>
            <button className="p-1.5 min-[375px]:p-2 text-gray-500 hover:bg-gray-100 rounded-full">
              <img src={downloadIcon} alt="Download" className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5" />
            </button>
            <button
              className="p-1.5 min-[375px]:p-2 text-gray-500 hover:bg-gray-100 rounded-full"
              onClick={handleClearHistory}
              disabled={isLoading || isLoadingHistory || isSending || isUploading}
            >
              <img src={deleteIcon} alt="Delete" className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5" />
            </button>
          </div>

          <div className="relative rounded-full" ref={menuRef}>
            <button
              className="p-1.5 min-[375px]:p-2 text-gray-500 hover:bg-gray-100 rounded-full flex items-center justify-center"
              onClick={() => setShowMenu(!showMenu)}
            >
              <img src={dotsIcon} alt="More options" className="w-8 h-8 min-[375px]:w-10 min-[375px]:h-10" />
            </button>

            {showMenu && (
              <div
                className={`absolute right-0 mt-2 z-10 rounded-full ${
                  hasMessages ? "flex flex-row gap-2" : "flex flex-col gap-2"
                }`}
              >
                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    className="w-10 h-10 min-[375px]:w-12 min-[375px]:h-12 flex items-center justify-center bg-white rounded-full shadow-md border border-gray-100 hover:bg-gray-50"
                    style={{ borderRadius: "100px" }}
                    onClick={() => {
                      item.action();
                      setShowMenu(false);
                    }}
                    disabled={isLoading || isLoadingHistory || isSending || isUploading}
                    title={item.label}
                  >
                    <img src={item.icon} alt={item.label} className="w-5 h-5 min-[375px]:w-6 min-[375px]:h-6" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <HealthJourneyModal 
        isOpen={showHealthModal} 
        onClose={() => setShowHealthModal(false)} 
      />
    </>
  );
};

const hasMedicalKeywords = (text) => {
  const medicalKeywords = ['diagnosis', 'medication', 'treatment', 'prescription'];
  return medicalKeywords.some(keyword => text.toLowerCase().includes(keyword));
};

export const MessagesList = React.memo(({
  messages,
  messagesEndRef,
  showQuestionBoxes,
  questions,
  handleQuestionClick,
}) => {
  const { theme } = useTheme();

  const renderChart = React.useCallback((chartData) => {
    return (
      <div className={`${
        theme === 'dark' ? 'bg-gray-800' : 'bg-white'
      } p-4 rounded-md shadow mt-4 w-full max-w-lg`}>
        <h4 className={`font-semibold ${
          theme === 'dark' ? 'text-white' : 'text-gray-800'
        } mb-2`}>
          Personal Health Analytics
        </h4>
        <HealthChart data={chartData} />
        <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-[#4ade80] rounded-full mr-1"></div>
            <span>Normal Range</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-[#f87171] rounded-full mr-1"></div>
            <span>Out of Range</span>
          </div>
        </div>
      </div>
    );
  }, [theme]);

  return (
    <div className="flex-1 overflow-auto mb-2 px-3">
      {messages.map((message, index) => (
        <div
          key={message.id}
          className={`mb-2 flex ${
            message.isUser ? "justify-end" : "justify-start"
          }`}
        >
          {!message.isUser && (
            <div className="mr-2 flex-shrink-0">
              <img src={chatLogo} alt="Bot" className="w-8 h-8 rounded-full" />
            </div>
          )}

          {message.isLoading ? (
            <div className={`${
              theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-800'
            } p-3 rounded-lg rounded-tl-none max-w-[80%]`}>
              <LoadingSpinner />
            </div>
          ) : (
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.isUser
                  ? "bg-[#00B9ED] text-white rounded-tr-none"
                  : theme === 'dark'
                    ? "bg-gray-700 text-white rounded-tl-none"
                    : "bg-gray-100 text-gray-800 rounded-tl-none"
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{message.text}</p>

              {/* Medical Disclaimer */}
              {!message.isUser && hasMedicalKeywords(message.text) && (
                <p className={`text-xs italic mt-2 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  This response is for informational purposes only and should not be considered a substitute for medical advice. Please consult a healthcare professional for medical concerns.
                </p>
              )}

              {/* Chart display */}
              {message.chartData && renderChart(message.chartData)}

              {/* File upload display */}
              {message.fileUpload && (
                <div className={`mt-2 ${
                  theme === 'dark' ? 'bg-gray-800' : 'bg-[#F1FAFA]'
                } p-3 rounded-lg relative w-full max-w-xs`}>
                  <div className="flex items-center">
                    <span className="mr-2">📄</span>
                    <span className={`text-sm ${
                      theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                    } truncate w-40 mr-2`}>
                      {message.fileUpload.filename}
                    </span>
                    {message.fileUpload.uploading !== false && (
                      <span className={`ml-auto text-xs ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {message.fileUpload.progress || 0}%
                      </span>
                    )}
                  </div>
                  {message.fileUpload.uploading !== false && (
                    <div className={`h-2 w-full ${
                      theme === 'dark' ? 'bg-gray-600' : 'bg-gray-200'
                    } rounded-full mt-2`}>
                      <div
                        className="bg-teal-500 h-2 rounded-full transition-all"
                        style={{
                          width: `${message.fileUpload.progress || 0}%`,
                        }}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* File content and analysis display */}
              {(message.fileData || message.analysis) && (
                <div className={`mt-2 ${
                  theme === 'dark' ? 'bg-gray-800' : 'bg-[#F1FAFA]'
                } p-3 rounded-lg relative w-full`}>
                  {message.fileData && (
                    <div className="mb-2">
                      <h4 className={`font-medium mb-1 ${
                        theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                      }`}>File Content:</h4>
                      <pre className={`text-sm whitespace-pre-wrap font-sans ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {message.fileData}
                      </pre>
                    </div>
                  )}
                  {message.analysis && (
                    <div>
                      <h4 className={`font-medium mb-1 ${
                        theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                      }`}>Analysis:</h4>
                      <pre className={`text-sm whitespace-pre-wrap font-sans ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {typeof message.analysis === 'object' 
                          ? JSON.stringify(message.analysis, null, 2)
                          : message.analysis}
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {index === messages.length - 1 && !message.isUser && (
                <div className="mt-2 space-y-2">
                  {(showQuestionBoxes || message.showQuestionBoxes) && (
                    <div className={`${
                      theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                    } border rounded-xl px-4 py-3`}>
                      <QuestionBoxes
                        questions={questions}
                        handleQuestionClick={handleQuestionClick}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {message.isUser && <div className="ml-2 flex-shrink-0 w-8" />}
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
});

// Chat input component
export const ChatInput = ({
  theme,
  inputValue,
  setInputValue,
  selectedFiles,
  fileInputRef,
  getFileIcon,
  handleRemoveFile,
  handleFileChange,
  sendMessage,
  handleFileUpload,
  isSending,
  isLoading,
  isLoadingHistory,
  isUploading,
  needsSignup,
  isLoggedIn,
  confirmUpload,
  sendIcon,
  setConfirmUpload,
  triggerCreditModal,
}) => (
  <div className="mt-auto">
    <div
      className="relative bg-white border border-gray-200 rounded-[20px] px-2 w-full max-w-[1300px] h-auto min-h-[120px] mx-auto"
    >
      <div className="w-full h-auto min-h-[50px] px-3 mb-2 flex items-center">
        <input
          type="text"
          className="w-full outline-none text-gray-600 text-base md:text-lg"
          placeholder="Start writing from here..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (selectedFiles.length > 0) {
                handleFileUpload();
              } else {
                sendMessage();
              }
            }
          }}
        />
      </div>

      <div className={`flex items-center justify-between ${theme === 'dark' ? 'bg-gray-600' : 'bg-[#F3F4F5]'} rounded-full px-2 sm:px-3 py-2`}>
        <div className="flex items-center gap-2 min-w-0">
          {/* Show upload button if no file selected or user is logged in */}
          {(selectedFiles.length === 0 || isLoggedIn) && (
            <button
              className="text-gray-400 flex items-center bg-white px-1.5 min-[375px]:px-2 sm:px-3 py-1.5 min-[375px]:py-2 text-xs sm:text-sm whitespace-nowrap overflow-hidden text-ellipsis flex-shrink-0"
              style={{ borderRadius: "100px" }}
              onClick={() => fileInputRef.current.click()}
              disabled={
                needsSignup ||
                isSending ||
                isLoading ||
                isLoadingHistory ||
                isUploading
              }
            >
              <AttachmentIcon className="flex-shrink-0" />
              <span className="ml-1 min-[375px]:ml-1 sm:ml-2 text-gray-500">
                Upload your document
              </span>
            </button>
          )}

          {/* Display selected files */}
          <div className="flex flex-nowrap overflow-x-auto gap-1 min-[375px]:gap-2 max-w-[calc(100vw-160px)] min-[375px]:max-w-[calc(100vw-120px)] sm:max-w-none">
            {selectedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center bg-blue-50 py-1 px-1.5 min-[375px]:px-2 sm:px-3 rounded-full flex-shrink-0"
              >
                <div className="mr-1 min-[375px]:mr-1 sm:mr-2">{getFileIcon(file)}</div>
                <span className="text-gray-700 text-xs sm:text-sm truncate max-w-[60px] min-[375px]:max-w-[80px] sm:max-w-[150px]">
                  {file.name}
                </span>
                <button
                  className="ml-1 min-[375px]:ml-1 sm:ml-2 text-gray-500 hover:text-gray-700 p-0.5 min-[375px]:p-1 rounded-full hover:bg-gray-200"
                  onClick={() => handleRemoveFile(index)}
                  disabled={isSending || isLoading || isLoadingHistory || isUploading}
                >
                  <CloseIcon />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Send button */}
        <button
          className={`${
            needsSignup ||
            isSending ||
            isLoading ||
            isLoadingHistory ||
            isUploading ||
            (inputValue.trim() === "" && selectedFiles.length === 0)
              ? "bg-gray-400"
              : "bg-[#00B9ED]"
          } px-3 sm:px-[23px] py-2 sm:py-[11px] rounded-[190px] flex items-center justify-center min-w-[38px] sm:min-w-[64px] h-[32px] sm:h-[38px]`}
          style={{borderRadius:'50px', marginRight:'0.2rem'}}
          onClick={() => {
            if (selectedFiles.length > 0) {
              handleFileUpload();
            } else {
              sendMessage();
            }
          }}
          disabled={
            needsSignup ||
            isSending ||
            isLoading ||
            isLoadingHistory ||
            isUploading ||
            (inputValue.trim() === "" && selectedFiles.length === 0)
          }
        >
          {isSending || isUploading ? (
            <div className="animate-spin h-4 sm:h-5 w-4 sm:w-5 border-2 border-white rounded-full border-t-transparent"></div>
          ) : (
            <img src={sendIcon} alt="Send" className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
        </button>
      </div>
    </div>
  </div>
);

export const CreditLimitModal = ({ onClose, onProceed }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white w-[90%] md:w-1/2 lg:w-2/5 p-6 lg:p-12 rounded-2xl text-center shadow-lg">
        <img src={emptyWallet} alt="Credits" className="mx-auto mb-4" />
        <h4 className="font-semibold">You're Out of Enough Credits!</h4>
        <p className="text-sm mt-2 text-gray-700">
          You've reached your <strong>credit limit.</strong>
        </p>
        <p>
          Create a <strong>free account</strong> to unlock unlimited analyses,
          priority-coded doctor questions, and health tracking.
        </p>
        <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <button className="bg-[#FFD700] text-black px-4 py-2 font-semibold w-[90%] sm:w-auto" style={{ borderRadius: "100px" }}
         onClick={onClose}>
        Create Account
        </button>
        <button className="border border-[#969696] px-4 py-2 text-[#969696] w-[90%] sm:w-auto" style={{ borderRadius: "100px" }}
         onClick={onProceed}>
        Proceed with Limit
        </button>
      </div>
      </div>
    </div>
  );
};

export const LoginRequiredModal = ({ onLogin, onCreateAccount, guestFingerprint }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
      <div className="bg-white w-[90%] md:w-[60%] lg:w-2/5 px-4 md:px-10 py-8 md:py-16 rounded-2xl text-center shadow-lg">
        <div className="flex items-center justify-center mb-6">
          <FontAwesomeIcon
            icon={faCircleExclamation}
            className="text-4xl md:text-5xl text-[#87CEEB]"
          />
        </div>

        <h4 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
          Hold On! Log In to Continue
        </h4>
        <p className="text-sm text-gray-700 leading-relaxed px-2 md:px-0">
          This feature is <strong>not accessible</strong> right now. To access
          this and other premium features, please <strong>log in</strong> to
          your account.
          <br className="hidden md:block" />
          If you <strong>don't have an account</strong> yet, sign up in just a
          few seconds and start exploring!
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <button
            className="bg-[#00B9ED] hover:bg-[#00a0d3] text-white px-6 py-2 rounded-full font-medium transition-all"
            style={{ borderRadius: "100px" }}
            onClick={onLogin}
          >
            Login
          </button>
          <button
            className="border border-[#00B9ED] text-[#00B9ED] px-6 py-2 rounded-full font-medium transition-all hover:bg-blue-50"
            style={{ borderRadius: "100px" }}
            onClick={onCreateAccount}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};

export const AppHeader = ({
  isLoggedIn,
  creditsLoading,
  credits,
  handleSignUp,
  handleSignIn,
  wellnessLogo,
  onMenuClick,
}) => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [userPhoto, setUserPhoto] = useState('');
  
  useEffect(() => {
    const userData = JSON.parse(sessionStorage.getItem('userData') || localStorage.getItem('userData') || '{}');
    if (userData && userData.firstName) {
      setUserName(userData.firstName);
    }
    if (userData && userData.photoURL) {
      setUserPhoto(userData.photoURL);
    }
  }, []);

  const handleSignOut = () => {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('userData');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    
    // Restore original guest fingerprint if it exists
    const originalGuestFingerprint = sessionStorage.getItem('originalGuestFingerprint');
    if (originalGuestFingerprint) {
      localStorage.setItem('guestFingerprint', originalGuestFingerprint);
      sessionStorage.removeItem('originalGuestFingerprint');
    }
    
    // IMPORTANT: Do NOT clear guest-related data
    // Preserve guest fingerprint, credits, and chat history
    // This allows users to return to their guest session after logout
    // The following items should NOT be removed:
    // - guestFingerprint
    // - guest_credits  
    // - guest_id
    // - chat_messages (for guest users)
    // - hasDocuments
    // - Any other guest-related localStorage items
    
    window.location.href = '/signin';
  };

  const handleProfileClick = () => {
    navigate('/accountsettings');
  };

  return (
    <header className="flex justify-between items-center h-20 w-full bg-white border-b border-gray-200">
      <div className="flex items-center ml-2 min-[375px]:ml-4 md:ml-10">
        <button 
          className="menu-button text-[#C2D7DD] mr-2 md:mr-[14px] hover:text-[#00B9ED] transition-colors duration-200"
          onClick={onMenuClick}
        >
          <svg
            width="24"
            height="20"
            viewBox="0 0 30 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-4 min-[375px]:w-6 min-[375px]:h-5 md:w-[30px] md:h-6"
          >
            <path
              d="M3.75 6H26.25"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.75 12H26.25"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.75 18H26.25"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <a href="/">
          <img
            src={wellnessLogo}
            alt="Wellness Core AI"
            className="h-6 min-[375px]:h-8 md:h-[42px] lg:h-[57px] w-auto min-[375px]:w-auto md:w-[150px] lg:w-[199px] px-2 min-[375px]:px-3"
          />
        </a>
      </div>
      <div className="flex items-center mr-4 md:mr-10">
        {!isLoggedIn && (
          <div className="bg-[#00B9ED1A] text-[#0099C3] h-8 md:h-[38px] md:px-6 md:w-auto lg:w-[120px] rounded-[70px] flex items-center justify-center mr-2 md:mr-4 lg:mr-4 font-['Roboto',sans-serif] font-medium text-xs md:text-[14px] whitespace-nowrap">
            {creditsLoading ? "Loading..." : `${Math.max(0, credits)} credits left`}
          </div>
        )}
        {isLoggedIn ? (
          <div className="flex items-center gap-4 md:gap-4">
            {/* Profile section with photo and name */}
            <div 
              onClick={handleProfileClick}
              className="flex items-center cursor-pointer hover:opacity-80 transition-opacity duration-200"
            >
              {/* Profile Photo */}
              <div className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 md:w-10 md:h-10 rounded-full overflow-hidden border-[1.5px] md:border-2 border-[#00B9ED] mr-1.5 min-[375px]:mr-2 md:mr-3">
                <img 
                  src={userPhoto || './src/assets/avatar.svg'} 
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = './src/assets/avatar.svg';
                  }}
                />
              </div>
              {/* User Name */}
              <span className="font-medium text-xs min-[375px]:text-sm md:text-base hover:text-[#00B9ED] transition-colors duration-200">
                {userName || 'User'}
              </span>
            </div>
            
            <button
              className="bg-red-500 text-white h-8 min-[375px]:h-10 md:h-12 px-2 min-[375px]:px-3 md:px-4 w-[80px] min-[375px]:w-[90px] md:w-[108px] font-['Roboto',sans-serif] font-medium text-xs min-[375px]:text-sm md:text-base whitespace-nowrap"
              style={{ borderRadius: "70px" }}
              onClick={handleSignOut}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <>
            <button
              className="text-gray-700 hover:bg-[#00B9ED] hover:text-white h-8 min-[375px]:h-10 md:h-12 px-2 min-[375px]:px-3 md:px-4 w-[80px] min-[375px]:w-[90px] md:w-[108px] font-['Roboto',sans-serif] font-medium text-xs min-[375px]:text-sm md:text-base whitespace-nowrap hidden sm:block transition-all duration-200"
              style={{ borderRadius: "70px", marginRight: "5px" }}
              onClick={handleSignUp}
            >
              Sign Up
            </button>
            <button
              className="bg-[#00B9ED] text-white h-8 min-[375px]:h-10 md:h-12 px-2 min-[375px]:px-3 md:px-4 w-[80px] min-[375px]:w-[90px] md:w-[108px] font-['Roboto',sans-serif] font-medium text-xs min-[375px]:text-sm md:text-base whitespace-nowrap"
              style={{ borderRadius: "70px" }}
              onClick={handleSignIn}
            >
              Sign In
            </button>
          </>
        )}
      </div>
    </header>
  );
};

// Notification components
export const NotificationComponents = ({
  error,
  fileError,
  isLoading,
  confirmUpload,
  isLoggedIn,
  selectedFiles,
  fileCreditCost,
  credits,
  isUploading,
  handleFileUpload,
  setSelectedFiles,
  setConfirmUpload,
  needsSignup,
  handleSignUp,
}) => (
  <>
    {/* Error message */}
    {error && (
      <div className="bg-red-50 text-red-700 p-3 mb-3 rounded-lg text-sm">
        {error}
        {needsSignup && (
          <button
            className="ml-2 text-red-700 font-medium underline"
            onClick={handleSignUp}
          >
            Sign up now
          </button>
        )}
      </div>
    )}

    {/* File error message */}
    {fileError && (
      <div className="bg-red-50 text-red-700 p-3 mb-3 rounded-lg text-sm">
        {fileError}
      </div>
    )}

    {/* Loading state for chat operations */}
    {isLoading && (
      <div className="bg-blue-50 text-blue-700 p-3 mb-3 rounded-lg text-sm flex items-center">
        <LoadingSpinner />
        <span className="ml-2">Processing your request...</span>
      </div>
    )}

    {/* File upload confirmation for guest users */}
    {!isLoggedIn &&
      confirmUpload &&
      selectedFiles.length > 0 &&
      !isUploading && (
        <div className="bg-yellow-50 text-yellow-700 p-3 mb-3 rounded-lg text-sm">
          <p>
            Uploading this file will cost {fileCreditCost} credits. You have{" "}
            {credits} credits remaining.
          </p>
          <div className="flex mt-2">
            <button
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2"
              onClick={handleFileUpload}
            >
              Upload File
            </button>
            <button
              className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-3 py-1 rounded"
              onClick={() => {
                setSelectedFiles([]);
                setConfirmUpload(false);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    {/* File upload progress for guest users */}
    {isUploading && (
      <div className="bg-blue-50 text-blue-700 p-3 mb-3 rounded-lg text-sm flex items-center">
        <LoadingSpinner />
        <span className="ml-2">Uploading and analyzing your file...</span>
      </div>
    )}

    {/* Credit warning when low */}
    {!isLoggedIn &&
      credits <= 2 &&
      credits > 0 &&
      !error &&
      !fileError &&
      !isLoading &&
      !isUploading &&
      !confirmUpload && (
        <div className="bg-yellow-50 text-yellow-700 p-3 mb-3 rounded-lg text-sm">
          You have only {credits} credit{credits === 1 ? "" : "s"} left. {" "}
          <button
            className="ml-2 text-yellow-700 font-medium underline"
            onClick={handleSignUp}
          >
            Sign up now
          </button>{" "}
          for unlimited access.
        </div>
      )}
  </>
);

export const QuestionBoxes = ({ questions, handleQuestionClick }) => {
  const { theme } = useTheme();
  
  return (
    <div className="w-full md:max-w-[90%] lg:w-[500px] flex flex-col lg:flex-row justify-center gap-4 my-4 mx-auto">
    {questions.map((question, index) => (
      <div
        key={index}
        className={`${
          theme === 'dark' 
            ? 'bg-gray-600 text-white border-gray-600 hover:bg-gray-700' 
            : 'bg-[#F8FAFB] text-gray-800 border-gray-200'
        } rounded-xl shadow border px-2 min-[375px]:px-4 md:px-6 py-2 min-[375px]:py-3 md:py-4 w-full lg:max-w-sm cursor-pointer hover:shadow-md transition`}
        onClick={() => handleQuestionClick(question.text)}
      >
        <p className="text-xs min-[375px]:text-sm text-center break-words">{question.text}</p>
      </div>
    ))}
  </div>
  );
};

export default {
  SuggestionCards,
  WelcomeSection,
  ChatHeader,
  MessagesList,
  ChatInput,
  AppHeader,
  NotificationComponents,
  QuestionBoxes,
  HealthChart,
  CreditLimitModal,
  LoginRequiredModal,
  HealthJourneyModal,
};