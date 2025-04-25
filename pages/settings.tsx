import React, {useState} from 'react';
import {GetServerSideProps, InferGetServerSidePropsType} from 'next';
import {Box, SimpleGrid, useDisclosure} from '@chakra-ui/react';
import {NextSeo} from "next-seo";
import PageHeader from "../components/page-header";
import {Grid, GridItem, Stack, Text} from "@chakra-ui/layout";
import Icon from "@chakra-ui/icon";
import {IoIosArrowDown} from "react-icons/io";
import {RiDashboardLine} from "react-icons/ri";

const Settings = () => {

    return (
        <>
            <NextSeo title="Settings" description="App Settings" />
            <PageHeader>
                <PageHeader.Title>Settings</PageHeader.Title>
                <PageHeader.Description>Settings</PageHeader.Description>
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

};

export default Settings;

