import {
  Box,
  SimpleGrid,
  Text,
  useColorModeValue,
  Flex,
  Stat,
  StatLabel,
  StatNumber,
  Heading,
  Icon
} from "@chakra-ui/react";
import { NextSeo } from "next-seo";
import PageHeader from "../components/page-header";
import { useEffect, useState } from "react";
import { withAuth } from "../lib/withAuth";
import { getDashboardStatistics } from "../services/adminService";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaHourglassHalf,
  FaBuilding,
  FaClipboardList,
  FaFlag,
  FaPencilAlt,
} from "react-icons/fa";


const STATUS_COLORS: Record<string, string> = {
  Approved: "#38a169", 
  Rejected: "#e53e3e", 
  Pending: "#ecc94b",  
};

function DashboardAdmin() {
  const [stats, setStats] = useState<any>(null);
  const bg = useColorModeValue("white", "gray.700");
  const cardBorder = useColorModeValue("gray.200", "gray.600");

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getDashboardStatistics();
        if (data && data.success) {
          setStats(data.stats);
        } else {
          console.warn("⚠️ data.success is false or data is missing:", data);
        }
      } catch (err) {
        console.error("❌ fetchData threw error:", err);
      }
    }
    fetchData();
  }, []);

  if (!stats) {
    return <Text p={6}>Loading statistics...</Text>;
  }
const infoItems = [
  {
    label: "Approved Announcements",
    value: stats.announcementInfo.approved,
    icon: FaCheckCircle,
    color: "green.500",
  },
  {
    label: "Rejected Announcements",
    value: stats.announcementInfo.rejected,
    icon: FaTimesCircle,
    color: "red.500",
  },
  {
    label: "Pending Announcements",
    value: stats.announcementInfo.pending,
    icon: FaHourglassHalf,
    color: "orange.400",
  },
  {
    label: "Approved Companies",
    value: stats.comanyInfo.approved,
    icon: FaCheckCircle,
    color: "green.500",
  },
  {
    label: "Rejected Companies",
    value: stats.comanyInfo.rejected,
    icon: FaTimesCircle,
    color: "red.500",
  },
  {
    label: "Pending Companies",
    value: stats.comanyInfo.pending,
    icon: FaHourglassHalf,
    color: "orange.400",
  },
  {
    label: "Total logs by me",
    value: stats.adminActivity.totalActions,
    icon: FaPencilAlt,
    color: "purple.600",
  },
  {
    label: "Total logs by moderators",
    value: stats.moderatorActivity.totalActions,
    icon: FaPencilAlt,
    color: "blue.600",
  },
  {
    label: "Total Reported announcements",
    value: stats.announcementInfo.reportedAnnouncement,
    icon: FaFlag,
    color: "pink.600",
  },
];

  const companyData = [
    { name: "Approved", value: stats.comanyInfo.approved },
    { name: "Pending", value: stats.comanyInfo.pending },
    { name: "Rejected", value: stats.comanyInfo.rejected },
  ];

  const announcementData = [
    { name: "Approved", value: stats.announcementInfo.approved },
    { name: "Pending", value: stats.announcementInfo.pending },
    { name: "Rejected", value: stats.announcementInfo.rejected },
  ];

   const logedInadminActivityOnAnnData = [
    { name: "Approved", value: stats.announcementInfo.approvedByAdmin },
    { name: "Rejected", value: stats.announcementInfo.rejectedByAdmin },
  ];
  const logedInadminActivityOnCompanyData = [
    { name: "Approved", value: stats.comanyInfo.approvedByAdmin },
    { name: "Rejected", value: stats.comanyInfo.rejectedByAdmin },
  ];

const groupedStats = [
  {
    name: "Admin (me)",
    Approved: stats.adminActivity.approvedLastWeek,
    Rejected: stats.adminActivity.rejectedLastWeek,
  },
  {
    name: "All Moderators",
    Approved: stats.moderatorActivity.approvedLastWeek,
    Rejected: stats.moderatorActivity.rejectedLastWeek,
  },
  {
    name: "New Announcements",
    Approved:  stats.adminActivity.approvedLastWeek+stats.moderatorActivity.approvedLastWeek,
    Rejected:  stats.adminActivity.rejectedLastWeek+ stats.moderatorActivity.rejectedLastWeek,
    "New added": stats.announcementInfo.newAddedThisWeek,
  },
];
const ACTION_COLORS = {
  Approved: "#38a169", 
  Rejected: "#e53e3e", 
  New: "#3182ce",    
};

  return (
    <Box p={6} bg={useColorModeValue("gray.50", "gray.800")} minH="100vh">
      <NextSeo title="Dashboard" description="Admin Dashboard Overview" />
      <PageHeader>
        <PageHeader.Title>Dashboard Admin</PageHeader.Title>
        <PageHeader.Description>Platform statistics overview</PageHeader.Description>
      </PageHeader>

      {/* Top Stats */}
      <SimpleGrid columns={[1, 2, 4]} spacing={6} mb={6}>
        {[
          { label: "Total Users", value: stats.totalUsers },
          { label: "Total Moderators", value: stats.totalModerators },
          { label: "Total Announcements", value: stats.announcementInfo.total },
          { label: "Total Companies", value: stats.comanyInfo.total },
        ].map((stat, i) => (
          <Stat
            key={i}
            bg={bg}
            border="1px solid"
            borderColor={cardBorder}
            borderRadius="2xl"
            p={4}
            shadow="md"
          >
            <StatLabel color="gray.500">{stat.label}</StatLabel>
            <StatNumber fontSize="2xl">{stat.value}</StatNumber>
          </Stat>
        ))}
      </SimpleGrid>

      {/* Donut Charts */}
      <Flex direction={["column", "row"]} gap={6} mb={6}>
        <Box flex={1} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" p={4}>
          <Text fontSize="lg" fontWeight="semibold" mb={4}>Companies Overviewed by me</Text>
          {logedInadminActivityOnCompanyData.every(item => item.value === 0) ? (
            <Flex align="center" justify="center" height="250px">
              <Text color="gray.500">No company data available</Text>
            </Flex>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={logedInadminActivityOnCompanyData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  label
                >
                  {logedInadminActivityOnCompanyData.map((entry, index) => (
                    <Cell key={`c-${index}`} fill={STATUS_COLORS[entry.name] || "#ccc"} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Box>

        <Box flex={1} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" p={4}>
          <Text fontSize="lg" fontWeight="semibold" mb={4}>Announcements Overviewed by me</Text>
          {logedInadminActivityOnAnnData.every(item => item.value === 0) ? (
            <Flex align="center" justify="center" height="250px">
              <Text color="gray.500">No announcement data available</Text>
            </Flex>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={logedInadminActivityOnAnnData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  label
                >
                  {logedInadminActivityOnAnnData.map((entry, index) => (
                    <Cell key={`a-${index}`} fill={STATUS_COLORS[entry.name] || "#ccc"} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Box>
      </Flex>

      {/* Week's Stats */}
<Box bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" p={6} mb={6} shadow="md">
  <Heading size="md" mb={4}>Weekly Announcement Statistics</Heading>
  <ResponsiveContainer width="100%" height={280}>
    <BarChart
      data={groupedStats}
      margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
      barCategoryGap="22%"

    >
      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
      <XAxis dataKey="name" tick={{ fill: "#718096", fontSize: 15 }} />
      <YAxis tick={{ fill: "#718096", fontSize: 12 }} />
      <Tooltip
        contentStyle={{ backgroundColor: bg, borderColor: cardBorder }}
        itemStyle={{ fontSize: 13 }}
        cursor={{ fill: "rgba(160, 174, 192, 0.1)" }}
      />
      <Legend verticalAlign="top" height={36} iconType="line"  />

      <Bar  dataKey="Approved" fill="#38a169" radius={[9, 9, 0, 0]} />
      <Bar dataKey="Rejected" fill="#e53e3e" radius={[9, 9, 0, 0]} />
      <Bar dataKey="New added" fill="#3182ce" radius={[9, 9, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
</Box>


      {/* All-Time Info */}
      <Box bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" p={4}>
  <Heading size="md" mb={4}>All-time Information</Heading>
  <SimpleGrid columns={[1, 2, 3]} spacing={4}>
    {infoItems.map((item, i) => (
      <Box key={i} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="xl" p={4} shadow="sm">
        <Flex align="center" gap={2} mb={2}>
          <Icon as={item.icon} color={item.color} boxSize={4} />
          <Text fontSize="sm" color="gray.500">{item.label}</Text>
        </Flex>
        <Text fontSize="xl" fontWeight="bold">{item.value}</Text>
      </Box>
    ))}
  </SimpleGrid>
      </Box>
    </Box>
  );
}

export default withAuth(DashboardAdmin, ['admin']);
