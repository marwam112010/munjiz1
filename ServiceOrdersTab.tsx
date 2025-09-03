import React from 'react';
import { ServiceOrder, Service, User, Project, Proposal } from '../../types';
import { PageState } from '../../App';

interface Task {
    id: number | string;
    type: 'service' | 'project';
    title: string;
    clientName: string;
    price: number;
    status: string;
    statusStyle: string;
    workspaceLink: PageState;
}

interface TasksTabProps {
  serviceOrders: ServiceOrder[];
  projects: Project[];
  proposals: Proposal[];
  services: Service[];
  users: User[];
  onNavigate: (page: PageState) => void;
}

const TasksTab: React.FC<TasksTabProps> = ({ serviceOrders, projects, proposals, services, users, onNavigate }) => {

  const getServiceStatusInfo = (status: ServiceOrder['status']) => {
    const map = {
      'pending-acceptance': { text: 'بانتظار القبول', style: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' },
      'in-progress': { text: 'قيد التنفيذ', style: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' },
      'delivered': { text: 'تم التسليم', style: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300' },
      'completed': { text: 'مكتمل', style: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' },
      'cancelled': { text: 'ملغي', style: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' },
      'in-dispute': { text: 'متنازع عليه', style: 'bg-gray-100 text-gray-800 dark:bg-slate-600 dark:text-slate-200' },
    };
    return map[status];
  };
  
   const getProjectStatusInfo = (status: Project['status']) => {
    const map = {
      'open': { text: 'مفتوح', style: 'bg-gray-100 text-gray-800 dark:bg-slate-600 dark:text-slate-200' },
      'in-progress': { text: 'قيد التنفيذ', style: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' },
      'delivered': { text: 'تم التسليم', style: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300' },
      'completed': { text: 'مكتمل', style: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' },
      'in-dispute': { text: 'متنازع عليه', style: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' },
    };
    return map[status];
  };

  const serviceTasks: Task[] = serviceOrders.map(order => {
    const service = services.find(s => s.id === order.serviceId);
    const client = users.find(u => u.id === order.clientId);
    const statusInfo = getServiceStatusInfo(order.status);
    return {
        id: `service-${order.id}`,
        type: 'service',
        title: service?.title || `خدمة #${order.serviceId}`,
        clientName: client?.name || `عميل #${order.clientId}`,
        price: order.package.price,
        status: statusInfo.text,
        statusStyle: statusInfo.style,
        workspaceLink: { page: 'serviceWorkspace', params: { id: order.id } }
    };
  });
  
  const projectTasks: Task[] = projects.map(project => {
      const client = users.find(u => u.id === project.client.id);
      const acceptedProposal = proposals.find(p => p.projectId === project.id && p.status === 'accepted');
      const statusInfo = getProjectStatusInfo(project.status);
      return {
        id: `project-${project.id}`,
        type: 'project',
        title: project.title,
        clientName: client?.name || `عميل #${project.client.id}`,
        price: acceptedProposal?.bidAmount || 0,
        status: statusInfo.text,
        statusStyle: statusInfo.style,
        workspaceLink: { page: 'workspace', params: { id: project.id } }
      };
  });

  const allTasks = [...serviceTasks, ...projectTasks];

  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">المهام الواردة</h2>
      <div className="overflow-x-auto">
        {allTasks.length > 0 ? (
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">المهمة</th>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">العميل</th>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">السعر</th>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">الحالة</th>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">الإجراء</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
              {allTasks.map(task => {
                return (
                  <tr key={task.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{task.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{task.type === 'service' ? 'خدمة' : 'مشروع'}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{task.clientName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300 font-semibold">{task.price.toFixed(2)} جنيه</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task.statusStyle}`}>
                            {task.status}
                        </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button onClick={() => onNavigate(task.workspaceLink)} className="font-semibold text-amber-600 dark:text-amber-500 hover:underline">
                        عرض التفاصيل
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-10 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <p className="text-slate-500 dark:text-slate-400">ليس لديك أي مهام واردة حتى الآن.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TasksTab;
