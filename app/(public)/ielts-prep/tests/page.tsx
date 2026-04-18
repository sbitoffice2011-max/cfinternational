import { File } from "lucide-react";
import Link from "next/link";

const mockTests = [
  {
    id: 1,
    name: "Mock Test 01",
    completed: false,
    link: "https://mocktest.cfinternational.com.bd/CF_INTERNATIONAL_LISTENING_MOCK_TEST_01.html",
  },
  {
    id: 2,
    name: "Mock Test 02",
    completed: true,
    link: "https://mocktest.cfinternational.com.bd/CF_INTERNATIONAL_LISTENING_MOCK_TEST_02.html",
  },
  {
    id: 3,
    name: "Mock Test 03",
    completed: false,
    link: "https://mocktest.cfinternational.com.bd/CF_INTERNATIONAL_LISTENING_MOCK_TEST_03.html",
  },
  {
    id: 4,
    name: "Mock Test 04",
    completed: false,
    link: "https://mocktest.cfinternational.com.bd/CF_INTERNATIONAL_LISTENING_MOCK_TEST_04.php",
  },
  {
    id: 5,
    name: "Mock Test 05",
    completed: false,
    link: "https://mocktest.cfinternational.com.bd/CF_INTERNATIONAL_LISTENING_MOCK_TEST_05.php",
  },
];

export default function MockTestSelector() {
  return (
    <div className="min-h-screen bg-gray-200">
      {/* Header */}
      <div className=" py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              CF INTERNATIONAL MOCK TEST
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Practice makes perfect. Choose from our 32 specialized mock tests
              to enhance your skills.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {mockTests.map((test) => (
            <Link
              key={test.id}
              href={test.link}
              className="flex items-center justify-center space-x-2  rounded-md py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
            >
              <span>
                <File className="text-white" />
              </span>
              <span className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                {test.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
