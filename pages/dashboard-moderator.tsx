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
} from "@chakra-ui/react";
import { NextSeo } from "next-seo";
import PageHeader from "../components/page-header";
import { useEffect, useState } from "react";
import { getDashboardStatisticsModerator } from "../services/adminService";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { withAuth } from "../lib/withAuth";

const STATUS_COLORS: Record<string, string> = {
  Approved: "#38a169",
  Rejected: "#e53e3e", 
  Pending: "#ecc94b",  
};

function DashboardModerator() {
  const [stats, setStats] = useState<any>(null);
  const bg = useColorModeValue("white", "gray.700");
  const cardBorder = useColorModeValue("gray.200", "gray.600");

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getDashboardStatisticsModerator();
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


const groupedStats = [
  {
    name: "Moderator (me)",
    Approved: stats.moderatorActivity.approvedLastWeek,
    Rejected: stats.moderatorActivity.rejectedLastWeek,
    New_Ann: stats.announcementInfo.newAddedThisWeek,
    Reported_Ann : stats.announcementInfo.reportedAnnouncement ||0
  }
];

  return (
    <Box p={6} bg={useColorModeValue("gray.50", "gray.800")} minH="100vh">
      <NextSeo title="Moderator Dashboard" description="Moderator Dashboard Overview" />
      <PageHeader>
        <PageHeader.Title>Dashboard Moderator</PageHeader.Title>
        <PageHeader.Description>Moderator statistics overview</PageHeader.Description>
      </PageHeader>

      {/* Stat Cards */}
      <SimpleGrid columns={[1, 2, 4]} spacing={6} mb={6}>
        {[
          { label: "Total Users", value: stats.totalUsers },
          { label: "Total Logs by Me", value: stats.moderatorActivity.totalActions },
          { label: "Total Announcements", value: stats.announcementInfo.total },
          { label: "Total Companies", value: stats.comanyInfo.total },
        ].map((card, i) => (
          <Stat
            key={i}
            bg={bg}
            border="1px solid"
            borderColor={cardBorder}
            borderRadius="2xl"
            p={4}
            shadow="md"
          >
            <StatLabel color="gray.500">{card.label}</StatLabel>
            <StatNumber fontSize="2xl">{card.value}</StatNumber>
          </Stat>
        ))}
      </SimpleGrid>

      {/* Donut Charts */}
      <Flex direction={["column", "row"]} gap={6} mb={6}>
        <Box flex={1} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" p={4}>
          <Text fontSize="lg" fontWeight="semibold" mb={4}>Companies Overviewed by me</Text>
          {companyData.every(item => item.value === 0) ? (
            <Flex align="center" justify="center" height="250px">
              <Text color="gray.500">No company data available</Text>
            </Flex>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={companyData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  label
                >
                  {companyData.map((entry, index) => (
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
          {announcementData.every(item => item.value === 0) ? (
            <Flex align="center" justify="center" height="250px">
              <Text color="gray.500">No announcement data available</Text>
            </Flex>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={announcementData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  label
                >
                  {announcementData.map((entry, index) => (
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
     <Box bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" p={4} mb={6}>
  <Heading size="md" mb={4}>Week’s Statistics</Heading>
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={groupedStats} margin={{ top: 10, bottom: 10 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="Approved" fill="#38a169" />
      <Bar dataKey="Rejected" fill="#e53e3e" />
      <Bar dataKey="New_Ann" fill="#3182ce" />
      <Bar dataKey="Reported_Ann" fill="#eb9834" />
    </BarChart>
  </ResponsiveContainer>
</Box>

    </Box>
  );
}

export default withAuth(DashboardModerator, ['moderator']);
