import {Grid, GridItem, SimpleGrid, Stack, Text} from "@chakra-ui/layout";
import { NextSeo } from "next-seo";
import PageHeader from "../components/page-header";
import Icon from "@chakra-ui/icon";
import {IoIosArrowDown} from "react-icons/io";
import {RiDashboardLine} from "react-icons/ri";

export default function Moderators() {
    return (
        <>
            <NextSeo title="Moderators" description="Moderators" />
            <PageHeader>
                <PageHeader.Title>Moderators</PageHeader.Title>
                <PageHeader.Description>This page is for CRUD operations of moderator accounts by admin.</PageHeader.Description>
                <PageHeader.Actions>
                    <Stack direction="row">
                        <Stack direction="row" alignItems="center">
                            <Text>This week</Text>
                            <Icon as={IoIosArrowDown} />
                        </Stack>
                        <Stack direction="row" alignItems="center">
                            <Text>Change view</Text>
                            <Icon as={RiDashboardLine} fontSize="2xl" />
                        </Stack>
                    </Stack>
                </PageHeader.Actions>
            </PageHeader>
            <Grid
                w="full"
                gap={8}
                templateColumns={["repeat(1, 1fr)",  "auto 300px"]}
            >
                <SimpleGrid columns={12} w="full">
                    <GridItem colSpan={12}>
                    </GridItem>
                </SimpleGrid>
            </Grid>
        </>
    );
}
