import { Box, SimpleGrid, Text, useColorModeValue, Flex } from "@chakra-ui/react";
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
    LineChart,
    Line,
    CartesianGrid,
} from "recharts";
import {withAuth} from "../lib/withAuth";

function DashboardModerator() {
    const [stats, setStats] = useState(null);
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

    // Card data
    const cards = [
        { label: "Users", value: stats.totalUsers },
        { label: "New This Week", value: stats.announcementInfo.newAddedThisWeek },
        { label: "Approved", value: stats.moderatorActivity.approvedLastWeek },
        { label: "Rejected", value: stats.moderatorActivity.rejectedLastWeek },
    ];

    // Chart data
    const announcementData = [
        { name: "Approved", value: stats.announcementInfo.approved },
        { name: "Rejected", value: stats.announcementInfo.rejected },
        { name: "Pending", value: stats.announcementInfo.pending },
    ];

    const activityData = [
        { name: "Total Actions", value: stats.moderatorActivity.totalActions },
        { name: "Approved", value: stats.moderatorActivity.approvedLastWeek },
        { name: "Rejected", value: stats.moderatorActivity.rejectedLastWeek },
    ];

    const COLORS = ["#3182ce", "#e53e3e", "#38a169"];

    return (
        <Box p={6} bg={useColorModeValue("gray.50", "gray.800")} minH="100vh">
            <NextSeo title="Moderator Dashboard" description="Moderator Dashboard Overview" />
            <PageHeader>
                <PageHeader.Title>Dashboard Moderator</PageHeader.Title>
                <PageHeader.Description>Moderator statistics overview</PageHeader.Description>
            </PageHeader>

            <SimpleGrid columns={[1, 2, 4]} spacing={6} mb={8}>
                {cards.map((card) => (
                    <Box
                        key={card.label}
                        bg={bg}
                        border="1px solid"
                        borderColor={cardBorder}
                        borderRadius="2xl"
                        boxShadow="md"
                        p={4}
                    >
                        <Text fontSize="sm" color="gray.500" mb={2}>{card.label}</Text>
                        <Text fontSize="2xl" fontWeight="bold">{card.value}</Text>
                    </Box>
                ))}
            </SimpleGrid>

            <Flex direction={["column", "row"]} gap={6} mb={8}>
                <Box flex={1} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                    <Text fontSize="lg" mb={4} fontWeight="semibold">Announcements Overview</Text>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={announcementData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {announcementData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </Box>

                <Box flex={1} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                    <Text fontSize="lg" mb={4} fontWeight="semibold">Moderator Activity</Text>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={activityData} margin={{ top: 0, right: 20, left: 0, bottom: 20 }}>
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="value">
                                {activityData.map((entry, index) => (
                                    <Cell key={`bar-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </Box>
            </Flex>

            <Box bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                <Text fontSize="lg" mb={4} fontWeight="semibold">Actions Trend</Text>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={activityData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="value" stroke={COLORS[0]} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}

export default withAuth(DashboardModerator, ['moderator']);
