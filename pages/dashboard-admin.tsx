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
    New: stats.announcementInfo.newAddedThisWeek,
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
  <Heading size="md" mb={4}>This Week's Actions</Heading>
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={groupedStats} margin={{ top: 20, bottom: 20 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="Approved" fill={ACTION_COLORS.Approved} radius={[4, 4, 0, 0]} />
      <Bar dataKey="Rejected" fill={ACTION_COLORS.Rejected} radius={[4, 4, 0, 0]} />
      <Bar dataKey="New" fill={ACTION_COLORS.New} radius={[4, 4, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
</Box>

      {/* All-Time Info */}
      <Box bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" p={4}>
        <Heading size="md" mb={4}>All-time Information</Heading>
        <SimpleGrid columns={[1, 2, 3]} spacing={4}>
          {[
            { label: "Approved Announcements", value: stats.announcementInfo.approved },
            { label: "Rejected Announcements", value: stats.announcementInfo.rejected },
            { label: "Pending Announcements", value: stats.announcementInfo.pending },
            { label: "Approved Companies", value: stats.comanyInfo.approved },
            { label: "Rejected Companies", value: stats.comanyInfo.rejected },
            { label: "Pending Companies", value: stats.comanyInfo.pending },
            { label: "Total logs by admins", value: stats.moderatorActivity.totalActions },
            { label: "Total logs by moderators", value: stats.adminActivity.totalActions},
            { label: "Total Reported announcemnts", value: stats.announcementInfo.reportedAnnouncement },

          ].map((item, i) => (
            <Box key={i} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="xl" p={4} shadow="sm">
              <Text fontSize="sm" color="gray.500" mb={1}>{item.label}</Text>
              <Text fontSize="xl" fontWeight="bold">{item.value}</Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}

export default withAuth(DashboardAdmin, ['admin']);
