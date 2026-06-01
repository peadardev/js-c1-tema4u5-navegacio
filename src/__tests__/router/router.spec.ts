import { describe, it, expect } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { createRouter, createMemoryHistory } from 'vue-router';
import App from '@/App.vue';
import StudentDetail from '@/modules/StudentDetail.vue';
import StudentList from '@/modules/StudentsList.vue';
import { students } from '@/assets/llista.ts';
import { type Student } from '@/models/student.interface.ts';

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'student', component: StudentList },
      { path: '/:id', name: 'student-detail', component: StudentDetail, props: true },
    ],
  });
}

async function checkStudentDetailOnRoute(id: string, student: Student) {
  it(`hauria de mostrar el detall de estudiant a la ruta "/${id}"`, async () => {
    //arrange
    const router = createTestRouter();
    await router.push(`/${id}`);
    await router.isReady();
    const wrapper = mount(App, {
      global: {
        plugins: [router],
      },
    });

    //act
    const text = wrapper.html();

    //assert
    expect(text).toContain(student.id);
    expect(text).toContain(student.name);
    expect(text).toContain(student.email);
    expect(text).toContain(student.course);
  });
}

async function checkStudentDetailOnClick(id: string, student: Student) {
  it(`hauria de navegar al detall de estudiant en fer click en enllaç "${id}"`, async () => {
    //arrange
    const router = createTestRouter();
    await router.push('/');
    await router.isReady();
    const wrapper = mount(App, {
      global: {
        plugins: [router],
      },
    });
    const linkDetail = wrapper.get(`[data-test="link-detail"][data-student-id="${id}"]`);

    //act
    await linkDetail.trigger('click');
    await flushPromises();
    const text = wrapper.html();

    //assert
    expect(router.currentRoute.value.path).toBe(`/${id}`);
    expect(text).toContain(student.id);
    expect(text).toContain(student.name);
    expect(text).toContain(student.email);
    expect(text).toContain(student.course);
  });
}

// Execute tests
describe('Routing llista estudiants', () => {
  it('hauria de mostrar la llista d estudiants a la ruta arrel "/"', async () => {
    //arrange
    const router = createTestRouter();
    await router.push('/');
    await router.isReady();
    const wrapper = mount(App, {
      global: {
        plugins: [router],
      },
    });
    const studentNames = students.map((stud) => stud.name);

    //act
    const text = wrapper.html();

    //assert
    expect(text).toContain("Llista d'estudiants");
    studentNames.forEach((stud) => {
      expect(text).toContain(stud);
    });
  });

  checkStudentDetailOnRoute('1', {
    id: 1,
    name: 'Estudiant_1',
    email: 'est1@gmail.com',
    course: 'curs_1',
  });

  checkStudentDetailOnRoute('3', {
    id: 3,
    name: 'Estudiant_3',
    email: 'est3@gmail.com',
    course: 'curs_3',
  });

  checkStudentDetailOnClick('1', {
    id: 1,
    name: 'Estudiant_1',
    email: 'est1@gmail.com',
    course: 'curs_1',
  });

  checkStudentDetailOnClick('2', {
    id: 2,
    name: 'Estudiant_2',
    email: 'est2@gmail.com',
    course: 'curs_2',
  });

  it('hauria de tornar al llistat en fer click al boto "Tornar"', async () => {
    //arrange
    const router = createTestRouter();
    await router.push('/1');
    await router.isReady();
    const wrapper = mount(App, {
      global: {
        plugins: [router],
      },
    });
    const linkBack = wrapper.get('[data-test="link-back"]');

    //act
    await linkBack.trigger('click');
    await flushPromises();

    //assert
    expect(router.currentRoute.value.path).toBe('/');
    expect(wrapper.html()).toContain("Llista d'estudiants");
  });
});
