import { Divider, Spacer, Stack } from "@chakra-ui/layout";
import React, { useContext } from "react";
import { useRouter } from "next/router";
import { NavContext } from "..";
import NavItem from "./nav-item";
import SectionDivider from "./section-divider";
import IntegrationItem from "./integration-item";
import CollapsedItem from "./collapsed-item";
import useAuthStore from "/lib/store";
import { getRoutesByRole, getIntegrationsByRole } from "/lib/routes";
import {FiPower, FiSettings} from "react-icons/fi";

const Sidebar = () => {
  const router = useRouter();
  const { isOpen } = useContext(NavContext);
  const { role } = useAuthStore();

  const routes = getRoutesByRole(role);
  const integrations = getIntegrationsByRole(role);

  const NavAction = isOpen ? CollapsedItem : NavItem;
  const IntegrationAction = isOpen ? CollapsedItem : IntegrationItem;

  return (
      <Stack
          layerStyle="card"
          rounded="xl"
          w={isOpen ? "60px" : "300px"}
          transition="width .4s ease-in-out"
          py={8}
          shadow="md"
          minH="full"
          spacing={2}
          fontSize="sm"
          display={["none", , "initial"]}
          overflowX={isOpen ? "initial" : "clip"}
          whiteSpace="nowrap"
      >
        {routes?.map((props, rid) => (
            <NavAction
                key={`nav-item-${rid}`}
                active={router.pathname === props.href}
                {...props}
            />
        ))}
        {isOpen ? <Divider /> : <SectionDivider>Integrations</SectionDivider>}
        {integrations?.map((props, iid) => (
            <IntegrationAction key={`int-item-${iid}`} {...props} />
        ))}
        <Spacer />

        <Divider display={{ md:"inline-block", lg:"inline-block" }} />
        <NavAction name="Settings" icon={FiSettings} />
        <NavAction name="Logout" icon={FiPower} />
      </Stack>
  );
};

export default Sidebar;
